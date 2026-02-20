# รันแต่ละเทสเคส

npx playwright test tests/library/SetUpAbookCategory.spec.ts -g "{ชื่อเทสเคส}"

# รันเฉพาะโมดูล (path folder)

npx playwright test tests/library/SetUpAbookCategory.spec.ts

# ทั้งหมด

npx playwright test

# codegen

npx playwright codegen --browser chromium --viewport-size="1440,768" "https://www.google.com"
