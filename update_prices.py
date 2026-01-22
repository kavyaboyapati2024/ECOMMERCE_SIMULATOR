import json
import math

# Read the products file
with open('frontend/src/data/products.json', 'r', encoding='utf-8') as f:
    products = json.load(f)

# Update prices to whole numbers (round up decimals)
for product in products:
    product['price'] = math.ceil(product['price'])

# Write back to file
with open('frontend/src/data/products.json', 'w', encoding='utf-8') as f:
    json.dump(products, f, indent=2, ensure_ascii=False)

print(f"Successfully updated {len(products)} product prices to whole numbers!")
