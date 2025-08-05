# 🔧 Fix: 'vite' is not recognized as a command

## 🚨 **Problem:** 
```
'vite' is not recognized as an internal or external command
```

## ✅ **Solution Steps:**

### **Step 1: Delete node_modules and package-lock.json**
```bash
# In the project folder (where package.json is):
rmdir /s node_modules
del package-lock.json
```

### **Step 2: Clear npm cache**
```bash
npm cache clean --force
```

### **Step 3: Reinstall everything**
```bash
npm install
```

### **Step 4: Try running dev server**
```bash
npm run dev
```

## 🎯 **Alternative Method (if above doesn't work):**

### **Use npx instead:**
```bash
npx vite
```

## 🔍 **Verify Setup:**
After `npm install`, you should see:
- ✅ `node_modules/` folder created
- ✅ `package-lock.json` file created
- ✅ No error messages during install

## 📋 **Expected Success Output:**
```
  VITE v5.4.2  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🚨 **If Still Not Working:**
1. Check Node.js version: `node --version` (should be 16+)
2. Check npm version: `npm --version`
3. Try: `npm run build` to test if other scripts work

The issue is that Vite wasn't properly installed in node_modules!