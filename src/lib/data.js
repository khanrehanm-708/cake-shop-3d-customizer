import { supabase, hasSupabase } from './supabase.js';
import { products as localProducts, categories as localCategories, testimonials as localTestimonials } from '../data/products.js';

export async function fetchProducts() {
  if (!hasSupabase) return localProducts;
  const { data, error } = await supabase.from('products').select('*, categories(name, slug)').order('created_at', { ascending: false });
  if (error || !data || data.length === 0) return localProducts;
  return data.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.categories?.name || 'Cakes',
    description: p.description,
    price: Number(p.price),
    image: p.image,
    rating: Number(p.rating || 0),
    reviews: p.reviews || 0,
    tags: p.tags || [],
    available: p.available,
    stock: p.stock,
  }));
}

export async function fetchCategories() {
  if (!hasSupabase) return localCategories;
  const { data, error } = await supabase.from('categories').select('*').order('sort_order');
  if (error || !data || data.length === 0) return localCategories;
  return data.map((c) => ({ id: c.id, name: c.name, slug: c.slug, image: c.image, description: c.description }));
}

export async function fetchTestimonials() {
  if (!hasSupabase) return localTestimonials;
  const { data, error } = await supabase.from('testimonials').select('*').eq('active', true);
  if (error || !data || data.length === 0) return localTestimonials;
  return data;
}

export async function fetchSiteSettings() {
  if (!hasSupabase) return null;
  const { data } = await supabase.from('site_settings').select('*').eq('id', 1).single();
  return data || null;
}

export async function createOrder(order) {
  const reference = 'ORD-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8).toUpperCase();
  if (!hasSupabase) {
    const row = { ...order, id: crypto.randomUUID(), reference, status: 'Pending Confirmation', payment_status: 'unpaid', payment_method: 'cod', created_at: new Date().toISOString() };
    const orders = JSON.parse(localStorage.getItem('alisha_orders') || '[]');
    orders.unshift(row);
    localStorage.setItem('alisha_orders', JSON.stringify(orders));
    return normalizeOrder(row);
  }
  const { data, error } = await supabase.from('orders').insert({ ...order, reference, status: 'Pending Confirmation', payment_status: 'unpaid', payment_method: 'cod' }).select().single();
  if (error) throw error;
  return normalizeOrder(data);
}

export async function fetchOrders() {
  if (!hasSupabase) {
    const orders = JSON.parse(localStorage.getItem('alisha_orders') || '[]');
    return orders.length ? orders : [];
  }
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
  if (error || !data) return [];
  return data.map(normalizeOrder);
}

export async function updateOrderStatus(id, status) {
  if (!hasSupabase) {
    const orders = JSON.parse(localStorage.getItem('alisha_orders') || '[]');
    const next = orders.map((o) => (o.id === id || o.reference === id ? { ...o, status } : o));
    localStorage.setItem('alisha_orders', JSON.stringify(next));
    return next;
  }
  const { error } = await supabase.from('orders').update({ status }).eq('reference', id);
  if (error) throw error;
  return null;
}

export async function saveProductsToDb(products) {
  if (!hasSupabase) {
    localStorage.setItem('alisha_products', JSON.stringify(products));
    return;
  }
  // upsert each product
  for (const p of products) {
    const row = {
      id: p.id,
      name: p.name,
      category_id: null,
      description: p.description,
      price: p.price,
      image: p.image,
      rating: p.rating,
      reviews: p.reviews,
      tags: p.tags,
      available: p.available !== false,
      stock: p.stock ?? null,
    };
    await supabase.from('products').upsert(row);
  }
}

export async function deleteProductFromDb(id) {
  if (!hasSupabase) return;
  await supabase.from('products').delete().eq('id', id);
}

export async function uploadImage(file) {
  if (!hasSupabase) return null;
  const fileName = `${Date.now()}_${file.name}`;
  const { data, error } = await supabase.storage.from('product-images').upload(fileName, file, {
    cacheControl: '3600',
    contentType: file.type,
  });
  if (error) throw error;
  return data.path;
}

export async function deleteImage(path) {
  if (!hasSupabase) return;
  const { error } = await supabase.storage.from('product-images').remove([path]);
  if (error) throw error;
}

export async function listImages() {
  if (!hasSupabase) return [];
  const { data, error } = await supabase.storage.from('product-images').list();
  if (error) throw error;
  return data.map(item => ({
    path: item.path,
    url: supabase.storage.from('product-images').getPublicUrl(item.path).data.publicUrl,
  }));
}

export async function fetchBanners() {
  if (!hasSupabase) return [];
  const { data, error } = await supabase.from('banners').select('*').order('sort_order');
  if (error || !data) return [];
  return data;
}

export async function saveBannersToDb(banners) {
  if (!hasSupabase) return;
  for (const b of banners) {
    await supabase.from('banners').upsert({
      id: b.id,
      title: b.title,
      subtitle: b.subtitle,
      image: b.image,
      link: b.link,
      position: b.position || 'hero',
      active: b.active !== false,
      sort_order: b.sort_order ?? 0,
    });
  }
}

export async function deleteBannerFromDb(id) {
  if (!hasSupabase) return;
  await supabase.from('banners').delete().eq('id', id);
}

export async function fetchHomeContent() {
  if (!hasSupabase) return [];
  const { data, error } = await supabase.from('home_content').select('*');
  if (error || !data) return [];
  return data;
}

export async function saveHomeContentToDb(content) {
  if (!hasSupabase) return;
  await supabase.from('home_content').upsert({ key: 'main', value: content });
}

export async function saveSiteSettingsToDb(settings) {
  if (!hasSupabase) return;
  await supabase.from('site_settings').upsert({ id: 1, ...settings });
}

export async function saveImagesToDb(images) {
  if (!hasSupabase) return;
  for (const img of images) {
    const { error } = await supabase.from('admin_images').upsert({
      id: img.id,
      file_name: img.file_name,
      storage_path: img.path,
      public_url: img.url,
      upload_date: img.upload_date,
      file_size: img.file_size,
      image_type: img.image_type,
      uploaded_by: img.uploaded_by,
    });
    if (error) throw error;
  }
}

export async function deleteImagesFromDb(paths) {
  if (!hasSupabase) return;
  // Delete from Supabase Storage first
  if (paths && paths.length > 0) {
    const { error: storageError } = await supabase.storage.from('product-images').remove(paths);
    if (storageError) throw storageError;
  }
  // Delete records from database
  if (paths && paths.length > 0) {
    const { error } = await supabase.from('admin_images').delete().in('storage_path', paths);
    if (error) throw error;
  }
}

function normalizeOrder(o) {
  return {
    id: o.reference || o.id,
    reference: o.reference,
    deliveryDate: o.delivery_date || o.deliveryDate,
    timeSlot: o.time_slot || o.timeSlot,
    subtotal: Number(o.subtotal),
    deliveryFee: Number(o.delivery_fee ?? o.deliveryFee ?? 0),
    grandTotal: Number(o.grand_total ?? o.grandTotal),
    customer: {
      name: o.customer_name || o.customer?.name,
      phone: o.customer_phone || o.customer?.phone,
      email: o.customer_email || o.customer?.email,
      address: o.address || o.customer?.address,
      city: o.city || o.customer?.city,
      pincode: o.pincode || o.customer?.pincode,
    },
    notes: o.notes,
    status: o.status,
    paymentStatus: o.payment_status || o.paymentStatus || 'unpaid',
    paymentMethod: o.payment_method || o.paymentMethod || 'cod',
  };
}
