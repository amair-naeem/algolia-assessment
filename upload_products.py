"""
Technical Assignment Part One - Spencer and Williams sale on Cameras 
--------------------------------------------------------------------
Applies a 20% discount (floor to nearest whole number) to all products in the
"Cameras" category, then uploads the full product catalogue to
an Algolia index.

Usage:
    pip install algoliasearch
    python upload_products.py
"""

import json
import math
import os
from algoliasearch.search.client import SearchClientSync

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
ALGOLIA_APP_ID = os.getenv("ALGOLIA_APP_ID")
ALGOLIA_API_KEY = os.getenv("ALGOLIA_API_KEY",)
INDEX_NAME      = "spencer_williams_products"
DATA_FILE       = os.path.join(os.path.dirname(__file__), "data", "products.json")

CAMERA_CATEGORY  = "Cameras & Camcorders"
SALE_MULTIPLIER  = 0.80   # 20% off = 80% of original price

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def is_camera(product: dict) -> bool:
    """Return True if the product belongs to the Cameras & Camcorders category."""
    return CAMERA_CATEGORY in product.get("categories", [])


def apply_discount(price: float, multiplier: float) -> int:
    """Apply a sale multiplier and floor to the nearest whole number."""
    return math.floor(price * multiplier)


def transform(products: list) -> list:
    """Apply camera discount to relevant products; leave others unchanged."""
    transformed = []
    discounted_count = 0

    for product in products:
        record = product.copy()

        if is_camera(record):
            original_price = record["price"]
            record["price"] = apply_discount(original_price, SALE_MULTIPLIER)
            discounted_count += 1

        transformed.append(record)

    print(f"  {discounted_count} camera products discounted out of {len(products)} total.")
    return transformed


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    # 1. Load raw product data
    print(f"Loading products from {DATA_FILE} ...")
    with open(DATA_FILE, encoding="utf-8") as f:
        products = json.load(f)
    print(f"  {len(products)} products loaded.")

    # 2. Transform - discount camera category prices
    print("Applying 20% camera sale discount ...")
    records = transform(products)

    # 3. Upload to Algolia
    print(f"Uploading {len(records)} records to Algolia index '{INDEX_NAME}' ...")
    client = SearchClientSync(ALGOLIA_APP_ID, ALGOLIA_API_KEY)

    # save_objects batches records automatically (1000 per batch) and
    # returns a list of BatchResponse objects, one per chunk.
    responses = client.save_objects(INDEX_NAME, records)

    for resp in responses:
        client.wait_for_task(INDEX_NAME, resp.task_id)

    task_ids = [str(r.task_id) for r in responses]
    print(f"  Upload complete. Task IDs: {', '.join(task_ids)}")
    print("Done.")


if __name__ == "__main__":
    main()
