const fs = require('fs');
const c = fs.readFileSync('index.html', 'utf8');
const ids = ['view-setup', 'global-loader', 'btn-reg-google', 'btn-register-email', 'btn-save-profile', 'link-to-login', 'user-fullname'];
ids.forEach(id => {
    if(!c.includes('id="' + id + '"')) console.log('MISSING: ' + id);
});
