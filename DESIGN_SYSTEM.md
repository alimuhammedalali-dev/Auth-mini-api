auth-mini-api/
├── app.js
├── .env          (PORT, MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN)
├── .env.example
├── .gitignore
├── package.json
└── src/
    ├── models/User.js (done)
    ├── controllers/
    │   ├── auth.controller.js       ← signup, login, logout, profile
    │   └── protected.controller.js  ← 5 role-aware handlers
    ├── middlewares/
    │   ├── auth.js                  ← protect (JWT from cookie)
    │   ├── role.js                  ← restrictTo(...)
    │   └── validate.js              ← express-validator chains
    └── routes/
        ├── auth.routes.js           ← wires validators + auth.controller أدوات التحقق من صحة الأسلاك + وحدة التحكم في المصادقة
        └── protected.routes.js      ← wires protect, role, protected.controller حماية الأسلاك، الدور، وحدة التحكم المحمية

