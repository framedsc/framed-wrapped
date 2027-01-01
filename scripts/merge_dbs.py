import json
from datetime import datetime

DB_FILES = ["old_db.json", "new_db.json"]
OUTPUT_FILE = "merged_db.json"

entries_by_message_id = {}

# Read and merge databases (later databases take priority)
for filename in DB_FILES:
    with open(filename, "r", encoding="utf-8") as f:
        data = json.load(f)

    for entry in data.get("_default", {}).values():
        message_id = entry["message_id"]
        entries_by_message_id[message_id] = entry

# Deduplicate and sort chronologically
entries = list(entries_by_message_id.values())
entries.sort(key=lambda entry: datetime.fromisoformat(entry["date"]))

# Rebuild TinyDB structure with sequential internal IDs
merged = {"_default": {}}

for index, entry in enumerate(entries, start=1):
    merged["_default"][str(index)] = entry

# Save result
with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    json.dump(merged, f, indent=2, ensure_ascii=False)

print(f"Merged {len(entries)} unique entries into {OUTPUT_FILE}")