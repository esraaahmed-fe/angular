
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/Portfolio"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5411, hash: '48fdb6f1d4b3854a97c815a1627b7cfb08582038b59d8bf2b1f860b2aacb3fd8', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1053, hash: '6fd7c11fe0c45cd8776d2396685284a8563e9176919eb1b9d7dc3a2ffcdd7acd', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 21298, hash: 'c3b30067ec36ece4ed3e5875c32b6bc3d7549c521cea9e541ea6f47421cf2cdc', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'Portfolio/index.html': {size: 21821, hash: '1fcc42388b549197857a1f2ba2b3318deb0714585a0ee6978d949a65f6e049d7', text: () => import('./assets-chunks/Portfolio_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 18666, hash: 'd0ff841146fe2a351645cdba99c4b87565117e0f10da10694e888149ae44fa7d', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 18296, hash: 'f408c7922919ff3047b63dea6847841a3223370c5f855c291f6d410f638710db', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'styles-CUXB7VKV.css': {size: 305079, hash: '7L2z6xw69JI', text: () => import('./assets-chunks/styles-CUXB7VKV_css.mjs').then(m => m.default)}
  },
};
