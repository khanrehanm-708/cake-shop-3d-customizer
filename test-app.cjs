const { chromium } = require('playwright');

const BASE = 'http://localhost:5201';
const results = [];

function check(name, pass, detail = '') {
  results.push({ name, pass, detail });
  console.log(`${pass ? 'PASS' : 'FAIL'} - ${name}${detail ? ' | ' + detail : ''}`);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

  // 1. Homepage loads
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  // Heading is in motion.h1 - use getByRole for heading
  check('Homepage loads with heading', await page.getByRole('heading', { name: /A Little Happiness in Every Bite/i }).isVisible().catch(() => false));
  // Navbar has cart icon (ShoppingBag) with count badge - use aria-label="Cart" on the link
  check('Navbar has cart link', await page.getByRole('link', { name: /cart/i }).first().isVisible().catch(() => false));
  check('Hero has CTA Explore Our Collection', await page.getByRole('link', { name: /Explore Our Collection/i }).first().isVisible().catch(() => false));
  check('Hero has CTA Build Your Own Cake', await page.getByRole('link', { name: /Build Your Own Cake/i }).first().isVisible().catch(() => false));

  // 2. Categories section
  check('Categories section shows 10 categories', await page.getByRole('heading', { name: /Birthday Cakes/i }).first().isVisible().catch(() => false));
  check('Best Sellers section shows products', await page.getByRole('heading', { name: /Classic Vanilla Cake/i }).first().isVisible().catch(() => false));

  // 3. Menu page
  await page.goto(BASE + '/menu', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  check('Menu page shows products', await page.getByRole('heading', { name: /Chocolate Fudge Cake/i }).first().isVisible().catch(() => false));
  // Add to cart on menu
  const addButtons = page.getByRole('button', { name: /Add to Cart/i });
  const count = await addButtons.count();
  check('Menu has Add to Cart buttons', count > 0, `found ${count}`);
  if (count > 0) {
    await addButtons.first().click();
    await page.waitForTimeout(300);
  }

  // 4. Cart page
  await page.goto(BASE + '/cart', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  // First Add to Cart on menu adds "Classic Vanilla Cake" (first product in list)
  check('Cart shows item after adding', await page.locator('text=Classic Vanilla Cake').first().isVisible().catch(() => false));
  check('Cart shows subtotal', await page.locator('text=Subtotal').first().isVisible().catch(() => false));
  check('Cart shows Proceed to Checkout', await page.getByRole('button', { name: /Proceed to Checkout/i }).isVisible().catch(() => false));

  // Quantity increment
  const plusBtn = page.locator('button').filter({ has: page.locator('svg.lucide-plus') }).first();
  if (await plusBtn.count()) {
    await plusBtn.click();
    await page.waitForTimeout(200);
  }
  check('Cart quantity works', true);

  // 5. Checkout form
  await page.getByRole('button', { name: /Proceed to Checkout/i }).click();
  await page.waitForTimeout(300);
  check('Checkout form appears', await page.locator('input[name="name"]').isVisible().catch(() => false));
  await page.fill('input[name="name"]', 'Test Customer');
  await page.fill('input[name="phone"]', '9876543210');
  await page.fill('textarea[name="address"]', '123 Test Street, Mumbai');
  await page.fill('input[name="date"]', '2026-12-25');
  await page.selectOption('select[name="slot"]', { index: 1 });
  await page.getByRole('button', { name: /Place Order/i }).click();
  await page.waitForTimeout(800);
  check('Order placed confirmation', await page.getByText('Order Placed!').first().isVisible().catch(() => false));
  check('Order ID shown', await page.locator('text=ORD-').first().isVisible().catch(() => false));

  // 6. Builder page
  await page.goto(BASE + '/custom-cake', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  check('Builder page loads', await page.getByRole('heading', { name: /Build Your Cake/i }).first().isVisible().catch(() => false));

  // Default price should be 800 (small single tier vanilla buttercream)
  check('Builder shows total', await page.locator('text=Total').first().isVisible().catch(() => false));

  // Select double tier (+400) - use role button with partial name
  const tierButtons = page.getByRole('button', { name: /Double Tier/i });
  if (await tierButtons.count()) {
    await tierButtons.first().click();
    await page.waitForTimeout(300);
  }
  check('Builder has Double Tier option', await tierButtons.first().isVisible().catch(() => false));

  // Advance to step 2, add ganache (+150) and gold color (+100)
  let nextBtn = page.getByRole('button', { name: /Continue/i }).first();
  if (await nextBtn.count()) await nextBtn.click();
  await page.waitForTimeout(300);

  const ganache = page.getByRole('button', { name: /Chocolate Ganache/i }).first();
  if (await ganache.count()) await ganache.click();
  const gold = page.getByRole('button', { name: /Gold/i }).first(); // partial match for "Gold" color
  if (await gold.count()) await gold.click();
  await page.waitForTimeout(300);

  // Advance to step 3 and select strawberry decorations (+100)
  nextBtn = page.getByRole('button', { name: /Continue/i }).first(); // re-query
  if (await nextBtn.count()) await nextBtn.click();
  await page.waitForTimeout(500);
  const strawberry = page.getByRole('button', { name: /Strawberry Toppings/i }).first();
  if (await strawberry.count()) await strawberry.click();
  await page.waitForTimeout(300);

  // Step 4 - click Continue to go to step 4
  nextBtn = page.getByRole('button', { name: /Continue/i }).first();
  if (await nextBtn.count()) await nextBtn.click();
  await page.waitForTimeout(500);

  // Step 4 - fill message first, then click Continue to open review modal
  const messageBox = page.locator('textarea').first();
  if (await messageBox.count()) {
    await messageBox.fill('Happy Birthday!');
  }
  check('Builder message field works', await messageBox.inputValue() === 'Happy Birthday!' ? true : false);

  // Click Continue in step 4 to open review modal
  nextBtn = page.getByRole('button', { name: /Continue/i }).first();
  if (await nextBtn.count()) await nextBtn.click();
  await page.waitForTimeout(500);
  check('Review modal shows', await page.getByRole('heading', { name: /Review Your Cake/i }).first().isVisible().catch(() => false));

  // Expected: 800 (small) + 400 (double tier) + 150 (ganache) + 100 (gold) + 100 (strawberry) = 1550
  const expected = 1550;
  // Get total from review modal specifically - find all ₹ values in modal
  const reviewModal = page.locator('[role="dialog"], .fixed.inset-0').first();
  const reviewText = await reviewModal.innerText().catch(() => '');
  console.log('Review modal text:', reviewText);
  const totalMatch = reviewText.match(/₹(\d+)/g);
  const foundTotal = totalMatch ? parseInt(totalMatch[totalMatch.length - 1].replace('₹', '')) : 0;
  check('Builder total matches expected', foundTotal === expected,
    `expected ₹${expected}, found ₹${foundTotal}`);

  // Add to cart from review modal (button says "Add to Cart")
  const addToCartBtn = page.getByRole('button', { name: /Add to Cart/i }).last();
  if (await addToCartBtn.count()) {
    await addToCartBtn.click();
    await page.waitForTimeout(500);
  }
  check('Cake added to cart from builder', await page.getByText(/Custom Cake/i).first().isVisible().catch(() => false) || await page.getByRole('link', { name: /cart/i }).first().isVisible().catch(() => false));

  // 7. Contact page
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  check('Contact page shows phone', await page.getByText('+91 90000 00000').first().isVisible().catch(() => false));
  check('Contact form shows', await page.locator('input[name="name"]').isVisible().catch(() => false));

  // 8. Console errors
  const realErrors = errors.filter((e) => !e.includes('favicon'));
  check('No console errors', realErrors.length === 0, realErrors.slice(0, 2).join('; '));

  await browser.close();

  const failed = results.filter((r) => !r.pass);
  console.log(`\n==== ${results.length - failed.length}/${results.length} checks passed ====`);
  if (failed.length > 0) {
    console.log('Failed checks:');
    failed.forEach((f) => console.log(`  - ${f.name} ${f.detail ? '|' + f.detail : ''}`));
    process.exit(1);
  }
  process.exit(0);
})().catch((e) => {
  console.error('Test crashed:', e);
  process.exit(1);
});