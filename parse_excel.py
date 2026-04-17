import pandas as pd
import sys

def main():
    if len(sys.argv) < 2:
        print("Usage: python parse_excel.py <path_to_excel>")
        sys.exit(1)
        
    path = sys.argv[1]
    
    try:
        # Read all sheets into a dictionary
        sheets = pd.read_excel(path, sheet_name=None)
        
        for sheet_name, df in sheets.items():
            print(f"=== Sheet: {sheet_name} ===")
            print(df.head(20).to_markdown())
            print("\n")
            
    except Exception as e:
        print(f"Error reading {path}: {e}")

if __name__ == "__main__":
    main()
