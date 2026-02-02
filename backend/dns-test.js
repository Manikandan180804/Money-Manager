const dns = require('dns');
const host = '_mongodb._tcp.cluster0.j3kjarb.mongodb.net';

dns.resolveSrv(host, (err, addresses) => {
    if (err) {
        console.error('SRV lookup failed:', err);
        dns.lookup('cluster0.j3kjarb.mongodb.net', (err2, address) => {
            if (err2) {
                console.error('A lookup failed:', err2);
            } else {
                console.log('A lookup success:', address);
            }
        });
    } else {
        console.log('SRV lookup success:', addresses);
    }
});
