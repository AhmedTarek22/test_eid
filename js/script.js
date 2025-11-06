// نظام حساب الزوار المحسن
function countVisitors() {
  try {
    // الحصول على البيانات من LocalStorage أو تهيئتها
    let totalVisits = localStorage.getItem("totalVisits");
    let todayVisits = localStorage.getItem("todayVisits");
    let lastVisitDate = localStorage.getItem("lastVisitDate");
    let visitorId = localStorage.getItem("visitorId");

    // الحصول على التاريخ الحالي
    const currentDate = new Date().toDateString();
    const currentTime = new Date().toLocaleString("ar-EG");

    // إذا لم يكن هناك بيانات، نبدأ من الصفر
    if (totalVisits === null) {
      totalVisits = 0;
      todayVisits = 0;
    } else {
      totalVisits = parseInt(totalVisits);
      todayVisits = parseInt(todayVisits);
    }

    // التحقق إذا كان هذا زائر جديد
    if (!visitorId) {
      visitorId =
        "visitor_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
      localStorage.setItem("visitorId", visitorId);
      console.log("زائر جديد تم تسجيله:", visitorId);
    }

    // التحقق إذا كانت هذه أول زيارة اليوم
    if (lastVisitDate !== currentDate) {
      todayVisits = 1;
      localStorage.setItem("todayVisits", todayVisits);
      localStorage.setItem("lastVisitDate", currentDate);
      console.log("زيارة جديدة اليوم:", currentDate);
    } else {
      todayVisits = todayVisits + 1;
      localStorage.setItem("todayVisits", todayVisits);
    }

    // زيادة العداد الكلي
    totalVisits = totalVisits + 1;
    localStorage.setItem("totalVisits", totalVisits);
    localStorage.setItem("lastVisitTime", currentTime);

    // تحديث العرض
    const counterElement = document.getElementById("visitorCount");
    if (counterElement) {
      // تأثير التحميل
      counterElement.classList.add("loading");

      // محاكاة التأثير قبل التحديث
      setTimeout(() => {
        counterElement.textContent = totalVisits.toLocaleString();
        counterElement.classList.remove("loading");

        // إضافة تأثير عند تحديث العداد
        counterElement.style.transform = "scale(1.3)";
        setTimeout(() => {
          counterElement.style.transform = "scale(1)";
        }, 300);
      }, 500);

      // تحديث العنوان مع العداد
      document.title = `المهندس محمد عيد - ${totalVisits.toLocaleString()} زائر`;
    }

    // عرض إحصائيات إضافية في الكونسول
    console.log("إحصائيات الزوار:", {
      "إجمالي الزيارات": totalVisits,
      "زيارات اليوم": todayVisits,
      "آخر زيارة": localStorage.getItem("lastVisitTime"),
      "معرف الزائر": visitorId,
    });
  } catch (error) {
    console.log("خطأ في نظام العد:", error);
    // استمرارية الموقع حتى مع وجود خطأ في النظام
    const counterElement = document.getElementById("visitorCount");
    if (counterElement) {
      counterElement.textContent = "1000+";
    }
  }
}

// إضافة تأثيرات تفاعلية للروابط
function setupSocialLinks() {
  const socialLinks = document.querySelectorAll("#social-media a");

  socialLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const platform = this.querySelector("figcaption").textContent;
      console.log(`تم النقر على: ${platform}`);

      // تأثير النقر
      const figure = this.querySelector("figure");
      figure.style.transform = "scale(0.95)";
      setTimeout(() => {
        figure.style.transform = "";
      }, 150);

      // تتبع النقرات (يمكنك إضافة Google Analytics هنا لاحقاً)
      trackClick(platform, this.href);
    });

    // تأثير عند التمرير
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)";
    });

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });
}

// تتبع النقرات (وظيفة مساعدة)
function trackClick(platform, url) {
  // يمكنك إضافة كود Google Analytics هنا
  const clickData = {
    platform: platform,
    url: url,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
  };

  console.log("تم تتبع النقرة:", clickData);

  // حفظ في localStorage للتتبع المحلي
  let clickHistory = JSON.parse(localStorage.getItem("clickHistory") || "[]");
  clickHistory.push(clickData);
  localStorage.setItem("clickHistory", JSON.stringify(clickHistory.slice(-50))); // حفظ آخر 50 نقرة فقط
}

// تهيئة الصفحة
function initializePage() {
  // تهيئة العداد إذا كانت هذه أول زيارة
  if (localStorage.getItem("totalVisits") === null) {
    localStorage.setItem("totalVisits", "0");
    localStorage.setItem("todayVisits", "0");
    localStorage.setItem("lastVisitDate", new Date().toDateString());
    console.log("تم تهيئة نظام العد لأول مرة");
  }

  // حساب الزوار
  countVisitors();

  // إعداد الروابط الاجتماعية
  setupSocialLinks();

  // التعامل مع أخطاء تحميل الصور
  window.addEventListener(
    "error",
    function (e) {
      if (e.target.tagName === "IMG") {
        console.log("فشل تحميل الصورة:", e.target.src);
        e.target.style.display = "none";

        // إذا كانت صورة الوسائط الاجتماعية، استبدال بأيقونة FontAwesome
        if (e.target.closest("#social-media")) {
          const parentFigure = e.target.closest("figure");
          const altText = e.target.alt;
          const iconClass = getIconClass(altText);

          if (iconClass) {
            const icon = document.createElement("i");
            icon.className = iconClass;
            icon.style.fontSize = "50px";
            icon.style.color = "#1a2a6c";
            e.target.parentNode.replaceChild(icon, e.target);
          }
        }
      }
    },
    true
  );
}

// الحصول على أيقونة FontAwesome المناسبة
function getIconClass(altText) {
  const iconMap = {
    "تيك توك": "fab fa-tiktok",
    واتساب: "fab fa-whatsapp",
    هاتف: "fas fa-phone",
    انستجرام: "fab fa-instagram",
    فيسبوك: "fab fa-facebook",
  };

  return iconMap[altText] || "fas fa-share-alt";
}

// استدعاء التهيئة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", initializePage);

// إضافة تأثير التمرير السلس
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
