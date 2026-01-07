import { chromium } from "playwright";

const CONFIG = {
  categoryType: "za",
}

const browser = await chromium.launch({ headless: false });

const page = await browser.newPage();

await page.goto("https://www.saucedemo.com/");

const usernameInput = page.locator("input[id='user-name']");
const passwordInput = page.locator("input[id='password']");
const loginButton = page.locator("input[id='login-button']");

await usernameInput.fill("standard_user");
await passwordInput.fill("secret_sauce");
await loginButton.click();

if (page.url() == "https://www.saucedemo.com/inventory.html") {
  const inventoryItems = page.locator(".inventory_item");
  const invetorySelect = page.locator(".product_sort_container");

  if (CONFIG.categoryType) {
    await invetorySelect.selectOption(CONFIG.categoryType);
  }

  const productsData = [];

  for (const card of await inventoryItems.all()) {
    const name = await card.locator(".inventory_item_name").textContent();
    const description = await card.locator(".inventory_item_desc").textContent();
    const price = await card.locator(".inventory_item_price").textContent();
    const image = await card.locator("img").getAttribute("src");

    productsData.push({
      name,
      description,
      price,
      image,
    });
  }

  console.log(productsData);
  await browser.close();
}
