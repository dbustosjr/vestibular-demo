# 🚀 Deployment Guide

Complete guide to deploying your Vestibular AI demo to production.

---

## Prerequisites Checklist

Before deploying, ensure you have:

- [ ] GitHub account
- [ ] Vercel account (free tier works)
- [ ] Anthropic API key
- [ ] All code committed to git
- [ ] Tested locally (npm run dev works)

---

## Step 1: Prepare Your Repository

### 1.1 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `vestibular-demo` (or your choice)
3. Description: "AI-powered vestibular symptom management demo"
4. Visibility: Public or Private
5. **Do NOT** initialize with README (you already have one)
6. Click "Create repository"

### 1.2 Push Your Code

```bash
# Navigate to your project
cd vestibular-demo

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/vestibular-demo.git

# Verify remote was added
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

### 1.3 Verify on GitHub

- Go to your repository on GitHub
- Confirm all files are there
- Check that `.env.local` is NOT committed (it should be in .gitignore)

---

## Step 2: Get Anthropic API Key

### 2.1 Create Anthropic Account

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up (get $5 free credit)
3. Verify your email

### 2.2 Generate API Key

1. Navigate to **API Keys** in sidebar
2. Click **"Create Key"**
3. Name it: "Vestibular Demo - Production"
4. Copy the key (starts with `sk-ant-`)
5. **Save it securely** - you won't see it again!

---

## Step 3: Deploy to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. **Sign up with GitHub** (easiest method)
4. Authorize Vercel to access your GitHub

### 3.2 Import Project

1. From Vercel dashboard, click **"Add New"** → **"Project"**
2. Find your `vestibular-demo` repository
3. Click **"Import"**

### 3.3 Configure Build Settings

Vercel should auto-detect Next.js. Verify:

- **Framework Preset**: Next.js
- **Build Command**: `next build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`

### 3.4 Add Environment Variables

**CRITICAL STEP** - Add your API key:

1. Expand **"Environment Variables"**
2. Add variable:
   - **Key**: `ANTHROPIC_API_KEY`
   - **Value**: Your API key (`sk-ant-...`)
   - **Environment**: All (Production, Preview, Development)
3. Add second variable:
   - **Key**: `NEXT_PUBLIC_APP_URL`
   - **Value**: Leave blank for now (will update after deployment)

### 3.5 Deploy!

1. Click **"Deploy"**
2. Wait 2-3 minutes
3. Watch the build logs
4. Celebrate when you see "✓ Deployment ready"

### 3.6 Get Your URL

Your app is now live at:
```
https://vestibular-demo-abc123.vercel.app
```

### 3.7 Update Environment Variable

1. Copy your production URL
2. Go to **Project Settings** → **Environment Variables**
3. Edit `NEXT_PUBLIC_APP_URL`
4. Set value to your URL (e.g., `https://vestibular-demo-abc123.vercel.app`)
5. Redeploy: **Deployments** → **Redeploy**

---

## Step 4: Test Your Deployment

### 4.1 Functional Testing

Visit your production URL and test:

- [ ] Landing page loads
- [ ] Navigation works
- [ ] About page displays
- [ ] Check-in form (all 3 steps)
- [ ] AI coach responds (uses real API!)
- [ ] Dashboard shows data
- [ ] Clinician view works
- [ ] Patient detail pages load
- [ ] Export report downloads

### 4.2 Mobile Testing

Test on real devices:

- [ ] iPhone/iOS Safari
- [ ] Android Chrome
- [ ] Tablet views
- [ ] All features work on mobile

### 4.3 Performance Check

1. Run Lighthouse audit (Chrome DevTools)
2. Target scores:
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 90+

---

## Step 5: Custom Domain (Optional)

### 5.1 Buy Domain

Suggested registrars:
- Namecheap (~$10/year)
- Google Domains (~$12/year)
- GoDaddy (~$15/year)

Good domain ideas:
- vestibularai.com
- vestai.app
- vestibular-coach.com

### 5.2 Add to Vercel

1. Go to **Project Settings** → **Domains**
2. Click **"Add"**
3. Enter your domain: `yourdomain.com`
4. Follow DNS setup instructions
5. Wait for DNS propagation (5-60 minutes)
6. Verify with SSL certificate

---

## Step 6: Post-Deployment Tasks

### 6.1 Update Links

Update these in your code:
- README.md (add live demo link)
- Landing page (if you have a domain)
- About page

### 6.2 Set Up Analytics (Optional)

Add Vercel Analytics:
1. **Project Settings** → **Analytics**
2. Enable **Vercel Analytics** (free tier: 2,500 events/month)
3. Deploy to activate

### 6.3 Monitor Costs

Track Anthropic API usage:
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Check **Usage** tab
3. Set up billing alerts

Expected costs:
- **First month**: $0-1 (testing + demos)
- **Active use**: ~$0.12/month per daily user

---

## Step 7: Share Your Demo

### 7.1 Create Demo Video (Optional)

Using Loom (free tier):
1. Install Loom extension
2. Record 3-minute walkthrough:
   - Landing page
   - Complete check-in
   - AI response
   - Dashboard
   - Clinician view
3. Upload to YouTube or Loom
4. Add link to README

### 7.2 Share Links

Now you can share:
- **Live demo**: Your Vercel URL
- **Source code**: GitHub repository
- **Demo video**: Loom/YouTube link

Perfect for:
- Investor pitches
- Co-founder recruitment
- User feedback
- Portfolio showcase

---

## Troubleshooting

### Build Fails

**Problem**: Build error on Vercel

**Solution**:
1. Check build logs for specific error
2. Ensure it builds locally: `npm run build`
3. Check Node version matches (18+)
4. Verify all dependencies in package.json

### AI Not Responding

**Problem**: Check-ins complete but no AI response

**Solutions**:
1. Verify `ANTHROPIC_API_KEY` is set correctly
2. Check API key has credits
3. View deployment logs for API errors
4. Test API key locally first

### 404 Errors

**Problem**: Pages not found

**Solution**:
1. Clear Vercel cache and redeploy
2. Check file names match routes
3. Ensure all files committed to GitHub

### Environment Variables Not Working

**Problem**: `process.env.ANTHROPIC_API_KEY` is undefined

**Solution**:
1. Verify variable is set in Vercel
2. Redeploy after adding variables
3. Check variable name matches exactly
4. For client-side: use `NEXT_PUBLIC_` prefix

---

## Security Checklist

Before going live, verify:

- [ ] `.env.local` is gitignored (not in repo)
- [ ] API keys only in Vercel environment variables
- [ ] No sensitive data in client-side code
- [ ] CORS not disabled
- [ ] Medical disclaimer visible everywhere

---

## Monitoring

### Set Up Alerts

1. **Vercel** - Deployment notifications
2. **Anthropic** - Usage alerts at $5, $10, $20
3. **Uptime monitoring** - Use UptimeRobot (free)

---

## Rollback Plan

If something goes wrong:

1. **Quick rollback**:
   - Go to **Deployments**
   - Find last working deployment
   - Click **"..."** → **"Promote to Production"**

2. **Git rollback**:
   ```bash
   git log --oneline
   git revert <commit-hash>
   git push origin main
   ```

---

## Cost Optimization

### Minimize Costs

1. **Limit API calls**:
   - Add rate limiting
   - Cache responses (if repeated)
   - Use cheaper models for non-critical features

2. **Monitor usage**:
   - Set Anthropic budget limits
   - Track cost per user
   - Alert at thresholds

3. **Vercel free tier limits**:
   - 100 GB bandwidth/month
   - 100 serverless function executions/day
   - Should be plenty for demos!

---

## Next Steps

After deployment:

1. **Gather feedback** - Share with 5-10 test users
2. **Iterate** - Fix bugs, improve UX
3. **Analytics** - Track user behavior
4. **Scale** - If traction, consider:
   - Real database (Supabase, PlanetScale)
   - Authentication (Clerk, Auth0)
   - Custom domain
   - Professional hosting

---

## Support

If you run into issues:

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Anthropic Docs**: [docs.anthropic.com](https://docs.anthropic.com)

---

**Congratulations! Your demo is live! 🎉**

Share your deployment URL and show the world what you've built!
