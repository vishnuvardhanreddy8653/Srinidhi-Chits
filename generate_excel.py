import openpyxl

wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Migration Matrix"

headers = ["Feature", "Original", "PHP Version", "Status"]
ws.append(headers)

data = [
    ["Login", "✓", "✓", "Verify"],
    ["Register", "✓", "✓", "Verify"],
    ["Dashboard", "✓", "Partial", "Pending"],
    ["Gallery", "✓", "Partial", "Pending"],
    ["Chatbot", "✓", "Partial", "Pending"]
]

for row in data:
    ws.append(row)

# Make headers bold
for cell in ws[1]:
    cell.font = openpyxl.styles.Font(bold=True)

wb.save("migration-matrix.xlsx")
