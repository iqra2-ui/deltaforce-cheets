# Cloudflare deploy (read this)

## The real problem
Cloudflare shows "deltaforce-cheets — This Worker does not exist on your account"
because the Worker was NEVER created. Renaming wrangler.toml cannot create it.

## Fix in Cloudflare Dashboard (do exactly this)
1. Open https://dash.cloudflare.com → Workers & Pages
2. Click Create → Create Worker (or Import a repository / Connect to Git)
3. Choose Create a NEW Worker (do not pick "existing Worker")
4. Name: deltaforce-cheets
5. Connect GitHub repo: iqra2-ui/deltaforce-cheets
6. Set Deploy command to EXACTLY:
   npx wrangler deploy
   (If it says versions upload, change it — that fails until the Worker exists)
7. Build command: npm run build
8. Save and Deploy

## Or create it once from your PC
npx wrangler login
npm run deploy

After the first successful deploy, Git pushes will update the same Worker.
