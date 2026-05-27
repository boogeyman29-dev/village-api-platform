import pandas as pd
from sqlalchemy import create_engine
import os

# PostgreSQL connection
DATABASE_URL = "postgresql://postgres:postgres@localhost:5432/villageapi"

engine = create_engine(DATABASE_URL)

# Folder containing all Excel files
folder_path = r"all-india-villages-master-list-excel\dataset"

all_data = []

print("Searching for Excel files...")

# Read all files
for file_name in os.listdir(folder_path):

    if file_name.endswith(".xls") or file_name.endswith(".xlsx") or file_name.endswith(".ods"):

        file_path = os.path.join(folder_path, file_name)

        print(f"Reading: {file_name}")

        try:
            df = pd.read_excel(file_path)

            all_data.append(df)

        except Exception as e:
            print(f"Error reading {file_name}: {e}")

# Combine all data
print("Combining all files...")

final_df = pd.concat(all_data, ignore_index=True)

print("Total rows:", len(final_df))

# Keep only required columns
final_df = final_df.iloc[:, :8]

# Rename columns
final_df.columns = [
    "state_code",
    "state_name",
    "district_code",
    "district_name",
    "subdistrict_code",
    "subdistrict_name",
    "village_code",
    "village_name"
]

print("Uploading to PostgreSQL...")

# Upload to PostgreSQL
final_df.to_sql(
    "raw_villages",
    engine,
    if_exists="replace",
    index=False,
    chunksize=5000
)

print("SUCCESS: Full India dataset imported 🚀")