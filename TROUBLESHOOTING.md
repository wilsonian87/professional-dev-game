# Troubleshooting Guide

Common issues and solutions for the Professional Development Game.

## 🚨 **CRITICAL ISSUES - RESOLVED TODAY (August 21)**

### **Issue: 404 Errors on All Routes**
**Symptoms:** All pages showing "This page could not be found"
**Root Cause:** File extension conflicts between `.tsx` and `.js` in Next.js App Router
**Solution:** 
```bash
# 1. Stop dev server (Ctrl+C)
# 2. Clear Next.js cache
rm -rf .next
# 3. Rename main page to .js extension
mv app/page.tsx app/page.js
# 4. Restart dev server
npm run dev
```

### **Issue: Duplicate Page Warnings**
**Symptoms:** "Duplicate page detected" warnings in terminal
**Root Cause:** Multiple page files with same route (e.g., both `page.js` and `page.tsx`)
**Solution:** Keep only one page file per route, prefer `.js` for App Router

### **Issue: Import/Export Mismatches**
**Symptoms:** "Export X doesn't exist in target module" errors
**Root Cause:** Class name mismatches between files
**Solution:** Verify class names match exactly between import and export

## 🔧 **Common Issues & Solutions**

### **1. Development Server Won't Start**

#### **Port Already in Use**
```bash
# Check what's using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

#### **Node Modules Corrupted**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### **2. Build Errors**

#### **TypeScript Errors**
```bash
# Check for TypeScript issues
npx tsc --noEmit

# Fix any type errors before building
npm run build
```

#### **Next.js Cache Issues**
```bash
# Clear build cache
rm -rf .next

# Restart dev server
npm run dev
```

### **3. Routing Issues**

#### **App Router Not Recognizing New Pages**
```bash
# 1. Ensure file is named correctly (page.js, not page.tsx)
# 2. Clear cache
rm -rf .next
# 3. Restart server
npm run dev
```

#### **404 on New Routes**
- Check file naming: must be `page.js` (not `page.tsx`)
- Verify file is in correct directory structure
- Clear `.next` cache and restart

### **4. localStorage Issues**

#### **Quota Exceeded**
```bash
# Clear browser data
# Or use incognito mode for testing
```

#### **Access During SSR**
```javascript
// Always check if window exists before accessing localStorage
if (typeof window !== 'undefined') {
  // Safe to access localStorage
  const data = localStorage.getItem('key')
}
```

### **5. Component Import Errors**

#### **Module Not Found**
```bash
# Check file paths are correct
# Verify import statements match export names
# Clear cache and restart
rm -rf .next
npm run dev
```

## 🚀 **Quick Fix Commands**

### **Nuclear Option (Guaranteed Fix)**
```bash
# Stop server (Ctrl+C)
rm -rf .next
rm -rf node_modules
npm install
npm run dev
```

### **Cache Clear (Most Common Fix)**
```bash
# Stop server (Ctrl+C)
rm -rf .next
npm run dev
```

### **Type Check (Before Building)**
```bash
npx tsc --noEmit
```

## 📱 **Browser-Specific Issues**

### **Chrome**
- Full support
- Check DevTools console for errors

### **Firefox**
- Full support
- Check Console for errors

### **Safari**
- Full support
- Check Web Inspector for errors

### **Mobile Browsers**
- Responsive design supported
- Test on actual devices

## 🔍 **Debugging Steps**

### **1. Check Terminal Output**
- Look for compilation errors
- Check for port conflicts
- Verify file paths

### **2. Check Browser Console**
- JavaScript errors
- Network request failures
- localStorage issues

### **3. Check File Structure**
```bash
# Verify correct structure
ls -la app/
ls -la app/components/
```

### **4. Check Dependencies**
```bash
# Verify all packages installed
npm list

# Check for version conflicts
npm outdated
```

## 📚 **Useful Commands**

### **Development**
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
```

### **Debugging**
```bash
npx tsc --noEmit     # TypeScript check
npm run lint          # ESLint check
```

### **Cache Management**
```bash
rm -rf .next         # Clear Next.js cache
rm -rf node_modules  # Clear dependencies
```

## 🎯 **Prevention Tips**

1. **Always use `.js` extension** for page files in App Router
2. **Clear cache regularly** when adding new routes
3. **Check TypeScript** before building
4. **Test routes immediately** after adding them
5. **Keep file structure clean** and organized

## 🆘 **When to Ask for Help**

- Multiple cache clears don't work
- TypeScript errors persist after fixes
- Routes still 404 after file structure verification
- Build fails with unclear error messages

## 📝 **Issue Reporting Template**

When reporting issues, include:

```markdown
**Issue Description:**
[What's happening]

**Expected Behavior:**
[What should happen]

**Steps to Reproduce:**
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Error Messages:**
[Copy terminal/browser errors]

**Environment:**
- OS: [macOS/Windows/Linux]
- Node: [version]
- Next.js: [version]
- Browser: [Chrome/Firefox/Safari]

**What I've Tried:**
- [Cache clear]
- [Restart server]
- [Other attempts]
```

---

**Last Updated:** August 21, 2024  
**Status:** All major issues resolved, game fully functional! 🎉
