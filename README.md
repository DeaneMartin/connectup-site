# ConnectUP - Paraguay Residency & Tax Planning

## Deploy to Netlify

### Option 1: Drag & Drop (Quickest)
1. Run `npm install && npm run build` locally
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder onto the page
4. Done!

### Option 2: Git Deploy (Recommended for ongoing updates)
1. Push this repo to GitHub/GitLab/Bitbucket
2. Go to https://app.netlify.com
3. Click "Add new site" > "Import an existing project"
4. Connect your repo
5. Build settings are already configured in netlify.toml
6. Click "Deploy site"

### Option 3: Netlify CLI
1. Install: `npm install -g netlify-cli`
2. Run: `netlify login`
3. Run: `netlify init` (or `netlify deploy --prod`)

## Development
```
npm install
npm run dev
```

## Build
```
npm run build
```
