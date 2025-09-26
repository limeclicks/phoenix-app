#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing rc-util ESM module resolution issues...');

// Path to rc-util in node_modules
const rcUtilPath = path.join(__dirname, '..', 'node_modules', 'rc-util');

try {
  // Check if rc-util exists
  if (!fs.existsSync(rcUtilPath)) {
    console.log('❌ rc-util not found in node_modules');
    process.exit(1);
  }

  // Fix 1: Ensure all ES module files have proper file extensions
  const esPath = path.join(rcUtilPath, 'es');
  if (fs.existsSync(esPath)) {
    // Read package.json to modify type field
    const packageJsonPath = path.join(rcUtilPath, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

      // Remove the type: "module" if it exists to prevent ESM issues
      if (packageJson.type === 'module') {
        delete packageJson.type;
        fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
        console.log('✅ Removed type: "module" from rc-util package.json');
      }

      // Ensure main points to lib instead of es
      if (packageJson.main && packageJson.main.includes('/es/')) {
        packageJson.main = packageJson.main.replace('/es/', '/lib/');
        fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
        console.log('✅ Updated main entry point to use lib instead of es');
      }
    }
  }

  // Fix 2: Create symbolic links from es to lib for missing files
  const libPath = path.join(rcUtilPath, 'lib');
  if (fs.existsSync(libPath) && fs.existsSync(esPath)) {
    // Get all files in lib directory
    function copyLibToEs(libDir, esDir) {
      const items = fs.readdirSync(libDir);

      items.forEach(item => {
        const libItem = path.join(libDir, item);
        const esItem = path.join(esDir, item);
        const stat = fs.statSync(libItem);

        if (stat.isDirectory()) {
          // Ensure es directory exists
          if (!fs.existsSync(esItem)) {
            fs.mkdirSync(esItem, { recursive: true });
          }
          copyLibToEs(libItem, esItem);
        } else if (stat.isFile()) {
          // Copy missing files from lib to es
          if (!fs.existsSync(esItem)) {
            fs.copyFileSync(libItem, esItem);
            console.log(`✅ Copied missing file: ${item}`);
          }
        }
      });
    }

    copyLibToEs(libPath, esPath);
  }

  // Fix 3: Also fix rc-field-form and other rc packages
  const rcPackages = ['rc-field-form', 'rc-form', 'rc-table'];
  rcPackages.forEach(packageName => {
    const packagePath = path.join(__dirname, '..', 'node_modules', packageName);
    if (fs.existsSync(packagePath)) {
      const packageJsonPath = path.join(packagePath, 'package.json');
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

        if (packageJson.type === 'module') {
          delete packageJson.type;
          fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
          console.log(`✅ Fixed ${packageName} package.json`);
        }

        if (packageJson.main && packageJson.main.includes('/es/')) {
          packageJson.main = packageJson.main.replace('/es/', '/lib/');
          fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
          console.log(`✅ Updated ${packageName} main entry point`);
        }
      }
    }
  });

  console.log('✅ rc-util ESM issues fixed successfully!');
} catch (error) {
  console.error('❌ Error fixing rc-util:', error.message);
  process.exit(1);
}