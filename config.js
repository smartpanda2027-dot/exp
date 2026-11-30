// إعدادات الموقع. عدّل القيم بين علامتي التنصيص فقط.
// الرابط والمفتاح العام (anon) مصمّمان ليكونا علنيين. الحماية من قواعد الوصول في قاعدة البيانات.
// لا تضع هنا أبداً مفتاح service_role أو secret أو كلمة سر قاعدة البيانات.
window.APP_CONFIG = {
  SUPABASE_URL: 'https://xjrqibrfturgupqmkmvr.supabase.co/rest/v1/',        // مثال: https://abcdxyz.supabase.co
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqcnFpYnJmdHVyZ3VwcW1rbXZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMzM0MTQsImV4cCI6MjExMTYwOTQxNH0.RrUzLdjusWg7nI-lI7JUtXv42rwQ5fi-GsJ5U5J-STE', // المفتاح العام الطويل الذي يبدأ بـ eyJ
  PRICE_DATA_URL: 'https://smartpanda2027-dot.github.io/prices/data.js', // قائمة الأسعار (للأسماء)
  RED_DAYS: 14,     // أحمر: باقي هذا العدد من الأيام أو أقل
  YELLOW_DAYS: 37   // أصفر: حتى هذا العدد (شهر وأسبوع). بعده أخضر
};
