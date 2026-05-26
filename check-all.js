const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const ids = [
    'view-login', 'view-register', 'view-setup', 'global-loader',
    'btn-login-google', 'btn-reg-google', 'btn-login-email', 'btn-register-email', 'btn-save-profile',
    'link-to-register', 'link-to-login',
    'login-email', 'login-pass', 'reg-email', 'reg-pass', 'user-fullname'
];
let missing = false;
ids.forEach(id => {
    if(!c.includes('id="' + id + '"')) { console.log('MISSING: ' + id); missing = true; }
});
if(!missing) console.log('All IDs found.');
