(function() {
  // GA4 Measurement ID
  const GA_MEASUREMENT_ID = 'G-49J5DJQE51';

  // Load Google Tag script dynamically
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('js', new Date());

  // Disable automatic page view tracking to prevent duplicates with Next.js client-side transitions
  gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false
  });

  // Track page views manually
  let lastPath = window.location.pathname + window.location.search;
  function trackPageView() {
    gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.search
    });
  }

  // Helper to extract product name from pathname
  function getProductNameFromUrl() {
    const path = window.location.pathname;
    if (path.includes('/products/moringa-leaf-powder')) {
      return 'Moringa Leaf Powder';
    } else if (path.includes('/products/curry-leaf-powder')) {
      return 'Curry Leaf Powder';
    } else if (path.includes('/products/turmeric-powder')) {
      return 'Turmeric Powder';
    } else if (path.includes('/products/turmeric')) {
      return 'Turmeric';
    }
    return '';
  }

  // Check product page view
  function checkProductView() {
    const productName = getProductNameFromUrl();
    if (productName) {
      // Store in sessionStorage to preserve product context for enquiry attribution
      sessionStorage.setItem('last_viewed_product', productName);
      
      gtag('event', 'view_item', {
        product_name: productName,
        items: [{
          item_name: productName,
          item_id: window.location.pathname.split('/').filter(Boolean).pop()
        }]
      });
    }
  }

  // Setup enquiry form tracking (start, success, parameters)
  let formStarted = false;
  let prefillInterval = null;
  
  function setupEnquiryFormTracking() {
    formStarted = false; // Reset on page load/transition
    
    // Attempt prefill periodically since the React form is rendered client-side
    if (prefillInterval) clearInterval(prefillInterval);
    prefillInterval = setInterval(attemptPrefill, 500);
    // Clear interval after 10 seconds to avoid infinite polling if no form is on the page
    setTimeout(() => clearInterval(prefillInterval), 10000);
  }

  function attemptPrefill() {
    const select = document.querySelector('#inquiry select');
    if (select && !select.dataset.prefilled) {
      select.dataset.prefilled = 'true';
      const lastProduct = sessionStorage.getItem('last_viewed_product');
      if (lastProduct) {
        for (let i = 0; i < select.options.length; i++) {
          const optionText = select.options[i].text || select.options[i].value;
          if (optionText.toLowerCase() === lastProduct.toLowerCase()) {
            select.selectedIndex = i;
            select.value = select.options[i].value;
            // React controlled component update trigger
            const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
            if (setter) {
              setter.call(select, select.options[i].value);
            }
            select.dispatchEvent(new Event('change', { bubbles: true }));
            break;
          }
        }
      }
      clearInterval(prefillInterval);
    }
  }

  // Trigger initial page view, product view, and form setup
  if (document.readyState === 'complete') {
    trackPageView();
    checkProductView();
    setupEnquiryFormTracking();
  } else {
    window.addEventListener('load', () => {
      trackPageView();
      checkProductView();
      setupEnquiryFormTracking();
    });
  }

  // Form interaction starts (focusin)
  document.addEventListener('focusin', function(e) {
    const target = e.target;
    if (target && target.closest('#inquiry') && !formStarted) {
      formStarted = true;
      gtag('event', 'form_start', {
        form_name: 'enquiry_form'
      });
    }
  });

  // Intercept window.fetch to capture form submit parameters
  let pendingLeadData = null;
  const originalFetch = window.fetch;
  window.fetch = async function(url, options) {
    const urlString = typeof url === 'string' ? url : (url instanceof URL ? url.toString() : '');
    const isGoogleScript = urlString.includes('script.google.com/macros/s/');
    
    if (isGoogleScript && options && options.method === 'POST') {
      try {
        let product = '';
        let country = '';
        if (options.body) {
          try {
            const bodyData = JSON.parse(options.body);
            product = bodyData.product || '';
            country = bodyData.country || '';
          } catch (err) {}
        }
        
        if (!product) {
          product = sessionStorage.getItem('last_viewed_product') || '';
        }
        
        // Store pending lead data (ONLY non-PII fields)
        pendingLeadData = {
          form_name: 'enquiry_form',
          product: product,
          country: country
        };
        
        const response = await originalFetch.apply(this, arguments);
        return response;
      } catch (error) {
        pendingLeadData = null; // Clear if fetch threw an error
        throw error;
      }
    }
    
    return originalFetch.apply(this, arguments);
  };

  // Observe DOM changes to detect the success message
  const observer = new MutationObserver(function(mutations) {
    if (pendingLeadData) {
      const successMsg = document.querySelector('#inquiry p');
      if (successMsg && successMsg.textContent.includes('Thank you for contacting us')) {
        // Fire generate_lead event
        gtag('event', 'generate_lead', pendingLeadData);
        // Clear pending data to prevent duplicate firing
        pendingLeadData = null;
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Monitor SPA URL/History changes for Next.js transitions
  const handleUrlChange = () => {
    setTimeout(() => {
      const currentPath = window.location.pathname + window.location.search;
      if (currentPath !== lastPath) {
        lastPath = currentPath;
        trackPageView();
        checkProductView();
        setupEnquiryFormTracking();
      }
    }, 150); // slight delay to allow Next.js DOM updates
  };

  const originalPushState = history.pushState;
  history.pushState = function() {
    originalPushState.apply(this, arguments);
    handleUrlChange();
  };

  const originalReplaceState = history.replaceState;
  history.replaceState = function() {
    originalReplaceState.apply(this, arguments);
    handleUrlChange();
  };

  window.addEventListener('popstate', handleUrlChange);

  // Click tracking for commercially meaningful CTAs
  document.addEventListener('click', function(e) {
    const target = e.target.closest('a, button');
    if (!target) return;

    const href = target.getAttribute('href') || '';
    const text = (target.innerText || target.textContent || '').trim();

    // 1. WhatsApp floating button or direct link
    if (href.includes('wa.me') || href.includes('whatsapp.com')) {
      gtag('event', 'contact_click', {
        method: 'whatsapp',
        link_url: href
      });
      return;
    }

    // 2. Email link
    if (href.startsWith('mailto:')) {
      gtag('event', 'contact_click', {
        method: 'email',
        link_url: href
      });
      return;
    }

    // 3. Phone link
    if (href.startsWith('tel:')) {
      gtag('event', 'contact_click', {
        method: 'phone',
        link_url: href
      });
      return;
    }

    // 4. Request Quote clicks
    if (text.toLowerCase().includes('request quote')) {
      gtag('event', 'request_quote_click', {
        button_location: window.location.pathname
      });
      return;
    }

    // 5. Inquire/Enquire clicks on product pages
    if (text.toLowerCase().includes('inquire about this product') || text.toLowerCase().includes('enquire now')) {
      gtag('event', 'enquire_now_click', {
        product: sessionStorage.getItem('last_viewed_product') || ''
      });
      return;
    }
  });

})();
