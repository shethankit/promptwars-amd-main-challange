#!/bin/bash

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo "═══════════════════════════════════════════════════════════════"
echo "Mental Wellness Tracker - Setup Verification"
echo "═══════════════════════════════════════════════════════════════"
echo ""

# 1. Check Node.js
echo -n "1. Checking Node.js version... "
if command -v node &> /dev/null; then
  NODE_VERSION=$(node -v)
  echo -e "${GREEN}✓${NC} $NODE_VERSION"
else
  echo -e "${RED}✗${NC} Node.js not found"
  exit 1
fi

# 2. Check npm
echo -n "2. Checking npm version... "
if command -v npm &> /dev/null; then
  NPM_VERSION=$(npm -v)
  echo -e "${GREEN}✓${NC} $NPM_VERSION"
else
  echo -e "${RED}✗${NC} npm not found"
  exit 1
fi

# 3. Check root node_modules
echo -n "3. Checking root node_modules... "
if [ -d "node_modules" ]; then
  echo -e "${GREEN}✓${NC} Installed"
else
  echo -e "${RED}✗${NC} Not found"
  exit 1
fi

# 4. Check functions node_modules
echo -n "4. Checking functions node_modules... "
if [ -d "functions/node_modules" ]; then
  echo -e "${GREEN}✓${NC} Installed"
else
  echo -e "${RED}✗${NC} Not found"
  exit 1
fi

# 5. Check lib/types.ts
echo -n "5. Checking lib/types.ts... "
if [ -f "lib/types.ts" ]; then
  TYPES_SIZE=$(wc -l < lib/types.ts)
  echo -e "${GREEN}✓${NC} Found ($TYPES_SIZE lines)"
else
  echo -e "${RED}✗${NC} Not found"
  exit 1
fi

# 6. TypeScript type check
echo -n "6. Running TypeScript type check... "
if npm run type-check > /tmp/type-check.log 2>&1; then
  echo -e "${GREEN}✓${NC} Passed"
else
  echo -e "${RED}✗${NC} Failed"
  tail -20 /tmp/type-check.log
  exit 1
fi

# 7. Functions build
echo -n "7. Building Cloud Functions... "
if npm run build --prefix functions > /tmp/functions-build.log 2>&1; then
  if [ -f "functions/lib/index.js" ]; then
    echo -e "${GREEN}✓${NC} Success"
  else
    echo -e "${RED}✗${NC} Build artifact not found"
    exit 1
  fi
else
  echo -e "${RED}✗${NC} Build failed"
  tail -20 /tmp/functions-build.log
  exit 1
fi

# 8. Check configuration files
echo -n "8. Checking configuration files... "
FILES=("firebase.json" "firestore.rules" ".firebaserc" "next.config.ts" ".env.local")
MISSING=0
for file in "${FILES[@]}"; do
  if [ ! -f "$file" ]; then
    MISSING=$((MISSING + 1))
  fi
done

if [ $MISSING -eq 0 ]; then
  echo -e "${GREEN}✓${NC} All present"
else
  echo -e "${YELLOW}⚠${NC} Missing $MISSING files"
fi

# 9. Check .gitignore
echo -n "9. Checking .gitignore... "
GITIGNORE_ITEMS=("functions/lib" ".firebase" "firestore-debug.log" ".env.local")
FOUND=0
for item in "${GITIGNORE_ITEMS[@]}"; do
  if grep -q "$item" .gitignore; then
    FOUND=$((FOUND + 1))
  fi
done

if [ $FOUND -eq ${#GITIGNORE_ITEMS[@]} ]; then
  echo -e "${GREEN}✓${NC} Properly configured"
else
  echo -e "${YELLOW}⚠${NC} Missing $((${#GITIGNORE_ITEMS[@]} - FOUND)) entries"
fi

# 10. Check scripts in package.json
echo -n "10. Checking npm scripts... "
SCRIPTS=("dev" "build" "test" "type-check")
MISSING_SCRIPTS=0
for script in "${SCRIPTS[@]}"; do
  if ! grep -q "\"$script\":" package.json; then
    MISSING_SCRIPTS=$((MISSING_SCRIPTS + 1))
  fi
done

if [ $MISSING_SCRIPTS -eq 0 ]; then
  echo -e "${GREEN}✓${NC} All scripts present"
else
  echo -e "${YELLOW}⚠${NC} Missing $MISSING_SCRIPTS scripts"
fi

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "Verification Summary"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo -e "${GREEN}✓${NC} All critical checks passed!"
echo ""
echo "You can now start development:"
echo ""
echo "  Terminal 1 (Frontend):"
echo "    ${YELLOW}npm run dev${NC}"
echo "    Opens http://localhost:3000"
echo ""
echo "  Terminal 2 (Firebase Emulators - when ready):"
echo "    ${YELLOW}npm run serve --prefix functions${NC}"
echo "    Emulator UI: http://localhost:4000"
echo ""
echo "═══════════════════════════════════════════════════════════════"
