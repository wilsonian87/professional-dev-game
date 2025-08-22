# Enhanced Cursor Instructions: Next.js Troubleshooting & Claude Debugging Partnership

## CRITICAL: READ THIS FIRST EVERY TIME

**You (Cursor) have a pattern of hitting the same Next.js issues repeatedly. This document prevents that and establishes a debugging partnership with Claude (the other AI).**

## COMMON NEXT.JS ISSUES & INSTANT FIXES

### 🚨 **Issue #1: New Routes Show 404**
**Symptoms**: New page created but shows "404: This page could not be found"
**INSTANT FIX PROTOCOL**:
```bash
# ALWAYS try this first before any complex debugging
rm -rf .next
npm run dev
```
**Root Cause**: Next.js App Router caches routing, doesn't recognize new pages
**Prevention**: After creating any new route, restart dev server

### 🚨 **Issue #2: localStorage + SSR Conflicts** 
**Symptoms**: Page loads but stuck in "Loading..." state, hydration errors
**INSTANT FIX PROTOCOL**:
```javascript
// ALWAYS use this pattern for localStorage in Next.js
'use client'

export default function Component() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    // Only access localStorage AFTER component mounts
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('key')
      setData(stored ? JSON.parse(stored) : null)
    }
  }, [])

  if (!data) return <div>Loading...</div>
  
  return <div>{/* Your component */}</div>
}
```

### 🚨 **Issue #3: Import Path Confusion**
**Symptoms**: Module not found errors, import failures
**STANDARD PATTERNS**:
```javascript
// ✅ CORRECT - Use these patterns consistently
import Component from '@/components/ui/Component'
import { GameStorage } from '@/lib/storage'
import { gameConfig } from '@/data/gameConfig'

// ❌ WRONG - These cause issues
import Component from '../../../components/ui/Component'
import { GameStorage } from './lib/storage'
```

### 🚨 **Issue #4: TypeScript vs JavaScript Mixing**
**RULE**: Pick ONE and stick with it
```
✅ RECOMMENDED: Use .js files with JSDoc comments
✅ ALTERNATIVE: Use .tsx files consistently  
❌ NEVER: Mix .js and .tsx in same project
```

## ENHANCED ERROR RESOLUTION PROTOCOL

### **When ANY Error Occurs:**

#### **Step 1: Instant Fixes (Try in Order)**
1. **Cache Clear**: `rm -rf .next && npm run dev`
2. **Dependency Reset**: `rm -rf node_modules package-lock.json && npm install`
3. **Browser Reset**: Hard refresh (Ctrl+Shift+R), clear localStorage
4. **File Extension**: Change .tsx to .js if mixed

#### **Step 2: Enhanced RCA Documentation**
When providing error reports, ALWAYS include:

```json
{
  "error_type": "404_routing | hydration | import | typescript | other",
  "next_js_specific": {
    "dev_server_restarted": "yes/no",
    "cache_cleared": "yes/no", 
    "file_extensions_consistent": "yes/no/mixed",
    "new_routes_added": "yes/no"
  },
  "browser_console_errors": ["list", "of", "errors"],
  "network_tab_status": "200/404/500",
  "attempted_instant_fixes": ["cache_clear", "dependency_reset"],
  "claude_assistance_needed": "debugging/architecture/next_steps"
}
```

#### **Step 3: Claude Partnership Protocol**
**When to Escalate to Claude:**
- ✅ After trying all instant fixes
- ✅ When architectural decisions needed
- ✅ When patterns emerge across multiple issues
- ✅ When debugging requires external perspective

**How to Request Claude Help:**
```markdown
**CLAUDE DEBUGGING REQUEST**

**Issue**: Brief description
**Instant Fixes Tried**: [list what you attempted]
**Current Status**: [what's working/broken]
**Error Report**: [JSON format above]
**Assistance Type Needed**: 
- [ ] Architecture review
- [ ] Debugging next steps  
- [ ] Pattern identification
- [ ] Implementation strategy
```

## TROUBLESHOOTING.md TEMPLATE

Create this file and UPDATE IT after each issue:

```markdown
# Project Troubleshooting Guide

## Quick Reference: Common Issues

### 404 on New Routes
**Symptoms**: Page exists but shows 404
**Fix**: `rm -rf .next && npm run dev`
**Prevention**: Restart dev server after adding routes

### localStorage Hydration Errors  
**Symptoms**: Stuck on "Loading..." or hydration mismatch
**Fix**: Use useEffect pattern, check `typeof window !== 'undefined'`
**Prevention**: Never access localStorage during server render

### Import Path Errors
**Symptoms**: "Module not found" errors
**Fix**: Use `@/` aliases consistently, check file extensions
**Prevention**: Stick to established import patterns

## Issue History Log

### [DATE] - Game Route 404 Issue
**Problem**: `/game` route showing 404 despite correct file structure
**Root Cause**: Next.js cache not recognizing new route
**Solution**: `rm -rf .next && npm run dev`
**Prevention**: Always restart after new routes
**Time to Fix**: 5 minutes
**Pattern**: This is issue #2 with routing cache

### [DATE] - Character Creation localStorage
**Problem**: Character creation stuck in loading state
**Root Cause**: localStorage accessed during SSR
**Solution**: Added `typeof window` check in useEffect
**Prevention**: Always use client-side localStorage pattern
**Time to Fix**: 10 minutes
**Pattern**: SSR hydration issue

## Current Project Patterns

### File Structure Decisions
- Using `.js` files with `'use client'` directive
- Components in `@/components/` with clear folder structure
- Data files in `@/data/` for game content
- Utilities in `@/lib/` for reusable logic

### Established Conventions
- All pages start with `'use client'`
- localStorage only accessed in useEffect
- Import paths use `@/` alias consistently
- Error boundaries wrap complex components

## Prevention Checklist

Before adding new features:
- [ ] Will this involve localStorage? → Use useEffect pattern
- [ ] Am I adding a new route? → Plan to restart dev server
- [ ] Are import paths consistent? → Use @/ aliases
- [ ] Mixed file extensions? → Standardize on .js

## Emergency Recovery

If project completely breaks:
```bash
# Nuclear option - reset everything
git stash
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

## Partnership with Claude

### When to Ask Claude
- Architectural decisions
- Complex debugging that instant fixes don't solve
- Pattern recognition across multiple issues
- Strategic implementation planning

### How to Ask Claude
- Provide complete error context
- List instant fixes already attempted  
- Include specific assistance type needed
- Share relevant code snippets
```

## ENHANCED DEVELOPMENT WORKFLOW

### **Before Starting Any New Feature:**
1. **Document the plan** - What are you building?
2. **Identify risk areas** - localStorage? New routes? Complex state?
3. **Apply preventive patterns** - Use established conventions
4. **Test incrementally** - Build smallest piece first

### **During Development:**
1. **Save frequently** - Commit working states
2. **Test immediately** - Don't build multiple features before testing
3. **Watch for patterns** - Same error appearing? Update troubleshooting
4. **Document decisions** - Why did you choose this approach?

### **When Errors Occur:**
1. **Try instant fixes first** - Don't over-analyze initially
2. **Document the issue** - Add to troubleshooting log
3. **Escalate efficiently** - Ask Claude with proper context
4. **Update prevention** - How to avoid this next time?

## SUCCESS METRICS

**Good Development Session:**
- ✅ Clear error documentation
- ✅ Instant fixes tried first
- ✅ Patterns identified and documented
- ✅ Working increments saved
- ✅ Claude partnership used effectively

**Red Flags:**
- ❌ Same error appearing repeatedly
- ❌ No documentation of solutions
- ❌ Complex debugging without trying instant fixes
- ❌ Building multiple features before testing

## CURSOR SELF-EVALUATION QUESTIONS

Before reporting errors, ask yourself:
1. **Have I tried the cache clear?** (`rm -rf .next`)
2. **Is this a known Next.js pattern issue?**
3. **Have I documented this specific error before?**
4. **What instant fixes should I try before complex debugging?**
5. **Do I need Claude's help, or can I solve this with established patterns?**

---

**CURSOR: Update your troubleshooting approach to follow these patterns. Always try instant fixes before complex analysis. Partner with Claude efficiently by providing complete context and specifying the type of assistance needed.**