RITAMX VIDEO HUB — Cloudflare Pages + D1 (free-tier setup)

IMPORTANT VIDEO LIMITATION
This Pages project stores video TITLES and YouTube video IDs, not the actual large video files. Cloudflare Pages is not a 2 GB video storage service. Upload your 500 MB–2 GB video to YouTube (Unlisted if you only want to share by link), then add its URL in this site's admin panel. Unlisted is not private: anyone with the link can watch/share it. Check YouTube's current account/upload rules and policies.

DEPLOY USING CLOUDFLARE DASHBOARD
1. Create a GitHub repository and upload all files/folders in this project.
2. In Cloudflare Dashboard, open Workers & Pages > Create > Pages > Connect to Git.
3. Select the GitHub repository.
4. Framework preset: None. Build command: leave blank. Build output directory: public.
5. Create a D1 database named: ritamx-video-hub.
6. In D1 > Console, run the SQL from schema.sql.
7. In the Pages project > Settings > Functions > D1 database bindings, add:
   Variable name: DB
   D1 database: ritamx-video-hub
8. In Pages project > Settings > Variables and Secrets, add secret:
   ADMIN_PASSWORD = choose a strong unique password (do not share it).
9. Redeploy the Pages project.
10. Open your *.pages.dev URL. Click Admin login, enter your password, then add YouTube video links.

NOTES
- Free-tier quotas and availability are controlled by Cloudflare and may change. This project does not require R2 or a payment card for video storage because it does not store video files in Cloudflare.
- The admin password is sent over HTTPS in a request header. Do not use this on an insecure custom domain or share the password.
- To change the site, edit public/index.html and push to GitHub; Pages redeploys automatically.
