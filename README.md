<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Elevate Reads - Email Marketing Agency. 40-60% open rates, $5M+ revenue generated for 200+ clients. Custom email templates, strategy, and full-service campaigns.">
    <meta name="keywords" content="email marketing agency, email templates, ecommerce marketing, conversion optimization">
    <title>Elevate Reads - Email Marketing Agency | 40-60% Open Rates Guaranteed</title>
    
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body { 
            font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif; 
            line-height: 1.6; 
            color: #2d2d2d; 
            background-color: #f9f9f9;
        }
        
        :root {
            --primary: #ffd700;
            --dark: #1a1a1a;
            --gray: #2d2d2d;
            --light-gray: #f5f5f5;
            --white: #ffffff;
            --accent-red: #ff4444;
            --success: #22c55e;
        }
        
        /* HEADER & NAVIGATION */
        header {
            background: linear-gradient(135deg, var(--dark) 0%, #2d2d2d 100%);
            color: white;
            padding: 15px 0;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .header-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            font-size: 28px;
            font-weight: 800;
            color: var(--primary);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        nav {
            display: flex;
            gap: 30px;
            align-items: center;
        }
        
        nav a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
            position: relative;
        }
        
        nav a:hover {
            color: var(--primary);
        }
        
        nav a:after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background-color: var(--primary);
            transition: width 0.3s ease;
        }
        
        nav a:hover:after {
            width: 100%;
        }
        
        .cta-header-btn {
            background: var(--primary);
            color: var(--dark);
            padding: 10px 25px;
            border-radius: 6px;
            font-weight: 700;
            text-decoration: none;
            transition: all 0.3s ease;
            border: 2px solid var(--primary);
        }
        
        .cta-header-btn:hover {
            background: transparent;
            color: var(--primary);
        }
        
        /* HERO SECTION */
        .hero {
            background: linear-gradient(135deg, var(--dark) 0%, #2d2d2d 100%);
            color: white;
            padding: 100px 20px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .hero::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle at 20% 50%, rgba(255,215,0,0.1) 0%, transparent 50%),
                        radial-gradient(circle at 80% 80%, rgba(255,215,0,0.05) 0%, transparent 50%);
            pointer-events: none;
        }
        
        .hero-content {
            max-width: 900px;
            margin: 0 auto;
            position: relative;
            z-index: 1;
        }
        
        .hero h1 {
            font-size: 56px;
            margin-bottom: 20px;
            font-weight: 900;
            line-height: 1.2;
            color: white;
        }
        
        .hero h1 .highlight {
            color: var(--primary);
        }
        
        .hero-subtitle {
            font-size: 22px;
            color: #ddd;
            margin-bottom: 15px;
            font-weight: 500;
        }
        
        .hero-stats {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin: 40px 0;
            flex-wrap: wrap;
        }
        
        .stat {
            background: rgba(255,215,0,0.1);
            padding: 20px 30px;
            border-radius: 10px;
            border-left: 4px solid var(--primary);
        }
        
        .stat-number {
            font-size: 32px;
            font-weight: 900;
            color: var(--primary);
        }
        
        .stat-label {
            font-size: 14px;
            color: #bbb;
            margin-top: 8px;
        }
        
        .hero-cta {
            display: flex;
            gap: 20px;
            justify-content: center;
            margin-top: 40px;
            flex-wrap: wrap;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, var(--primary) 0%, #ffed4e 100%);
            color: var(--dark);
            padding: 18px 50px;
            border-radius: 8px;
            font-weight: 900;
            text-decoration: none;
            font-size: 16px;
            border: 3px solid var(--primary);
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(255,215,0,0.3);
            display: inline-block;
        }
        
        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(255,215,0,0.5);
        }
        
        .btn-secondary {
            background: transparent;
            color: var(--primary);
            padding: 18px 50px;
            border-radius: 8px;
            font-weight: 900;
            text-decoration: none;
            font-size: 16px;
            border: 3px solid var(--primary);
            cursor: pointer;
            transition: all 0.3s ease;
            display: inline-block;
        }
        
        .btn-secondary:hover {
            background: var(--primary);
            color: var(--dark);
        }
        
        /* SECTION STYLES */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        section {
            padding: 80px 20px;
        }
        
        .section-title {
            font-size: 44px;
            font-weight: 900;
            color: var(--dark);
            text-align: center;
            margin-bottom: 50px;
            position: relative;
        }
        
        .section-title::after {
            content: '';
            position: absolute;
            bottom: -15px;
            left: 50%;
            transform: translateX(-50%);
            width: 100px;
            height: 4px;
            background: var(--primary);
            border-radius: 2px;
        }
        
        .section-subtitle {
            font-size: 20px;
            color: #666;
            text-align: center;
            margin-bottom: 40px;
        }
        
        /* TRUST SECTION */
        .trust-section {
            background: linear-gradient(135deg, var(--light-gray) 0%, white 100%);
        }
        
        .trust-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            margin-top: 50px;
        }
        
        .trust-card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            text-align: center;
            border: 2px solid #eee;
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .trust-card:hover {
            transform: translateY(-8px);
            border-color: var(--primary);
            box-shadow: 0 8px 20px rgba(255,215,0,0.2);
        }
        
        .trust-icon {
            font-size: 50px;
            margin-bottom: 15px;
        }
        
        .trust-title {
            font-size: 20px;
            font-weight: 800;
            color: var(--dark);
            margin-bottom: 10px;
        }
        
        .trust-text {
            font-size: 14px;
            color: #666;
            line-height: 1.8;
        }
        
        /* SERVICES SECTION */
        .services-section {
            background: white;
        }
        
        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-top: 50px;
        }
        
        .service-card {
            background: linear-gradient(135deg, white 0%, #f9f9f9 100%);
            padding: 40px;
            border-radius: 12px;
            border: 2px solid #eee;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        
        .service-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), transparent);
        }
        
        .service-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 12px 30px rgba(255,215,0,0.2);
            border-color: var(--primary);
        }
        
        .service-number {
            font-size: 48px;
            font-weight: 900;
            color: var(--primary);
            opacity: 0.2;
            position: absolute;
            top: -10px;
            right: -10px;
        }
        
        .service-icon {
            font-size: 40px;
            margin-bottom: 15px;
        }
        
        .service-name {
            font-size: 24px;
            font-weight: 900;
            color: var(--dark);
            margin-bottom: 15px;
        }
        
        .service-price {
            font-size: 28px;
            color: var(--primary);
            font-weight: 900;
            margin-bottom: 15px;
        }
        
        .service-desc {
            font-size: 14px;
            color: #666;
            margin-bottom: 20px;
            line-height: 1.8;
        }
        
        .service-features {
            list-style: none;
            margin-bottom: 25px;
        }
        
        .service-features li {
            font-size: 13px;
            color: #555;
            margin-bottom: 10px;
            padding-left: 25px;
            position: relative;
        }
        
        .service-features li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: var(--primary);
            font-weight: 900;
            font-size: 16px;
        }
        
        .service-cta {
            background: var(--primary);
            color: var(--dark);
            padding: 12px 25px;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 800;
            font-size: 14px;
            transition: all 0.3s ease;
            display: inline-block;
            border: 2px solid var(--primary);
            cursor: pointer;
        }
        
        .service-cta:hover {
            background: transparent;
            color: var(--primary);
        }
        
        /* WHY US SECTION */
        .why-us {
            background: linear-gradient(135deg, var(--primary) 0%, #ffed4e 100%);
            color: var(--dark);
        }
        
        .why-us .section-title {
            color: var(--dark);
        }
        
        .why-us .section-title::after {
            background: var(--dark);
        }
        
        .features-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin-top: 50px;
        }
        
        .feature-item {
            background: rgba(26,26,26,0.05);
            padding: 30px;
            border-radius: 10px;
            border-left: 5px solid var(--dark);
        }
        
        .feature-title {
            font-size: 18px;
            font-weight: 900;
            color: var(--dark);
            margin-bottom: 12px;
        }
        
        .feature-text {
            font-size: 14px;
            color: #333;
            line-height: 1.8;
        }
        
        /* TESTIMONIALS */
        .testimonials {
            background: white;
        }
        
        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin-top: 50px;
        }
        
        .testimonial-card {
            background: linear-gradient(135deg, var(--light-gray) 0%, white 100%);
            padding: 30px;
            border-radius: 10px;
            border-left: 4px solid var(--primary);
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        
        .testimonial-stars {
            font-size: 16px;
            color: var(--primary);
            margin-bottom: 15px;
        }
        
        .testimonial-text {
            font-size: 15px;
            color: #666;
            margin-bottom: 20px;
            line-height: 1.8;
            font-style: italic;
        }
        
        .testimonial-author {
            font-weight: 800;
            color: var(--dark);
            margin-bottom: 5px;
        }
        
        .testimonial-role {
            font-size: 13px;
            color: #999;
        }
        
        /* PRICING SECTION */
        .pricing-section {
            background: linear-gradient(135deg, var(--light-gray) 0%, white 100%);
        }
        
        .pricing-table {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
            margin-top: 50px;
        }
        
        .pricing-card {
            background: white;
            border: 3px solid #eee;
            border-radius: 12px;
            padding: 40px 30px;
            text-align: center;
            position: relative;
            transition: all 0.3s ease;
        }
        
        .pricing-card.featured {
            border-color: var(--primary);
            transform: scale(1.05);
            box-shadow: 0 10px 40px rgba(255,215,0,0.3);
        }
        
        .pricing-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        
        .pricing-badge {
            position: absolute;
            top: -15px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary);
            color: var(--dark);
            padding: 8px 20px;
            border-radius: 20px;
            font-weight: 800;
            font-size: 12px;
        }
        
        .pricing-name {
            font-size: 22px;
            font-weight: 900;
            color: var(--dark);
            margin-top: 15px;
            margin-bottom: 15px;
        }
        
        .pricing-amount {
            font-size: 48px;
            font-weight: 900;
            color: var(--primary);
            margin-bottom: 10px;
        }
        
        .pricing-period {
            font-size: 13px;
            color: #999;
            margin-bottom: 30px;
        }
        
        .pricing-features {
            list-style: none;
            text-align: left;
            margin-bottom: 30px;
        }
        
        .pricing-features li {
            font-size: 14px;
            color: #666;
            margin-bottom: 12px;
            padding-left: 25px;
            position: relative;
        }
        
        .pricing-features li::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: var(--primary);
            font-weight: 900;
        }
        
        .pricing-cta {
            background: var(--primary);
            color: var(--dark);
            padding: 14px 40px;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 900;
            display: block;
            transition: all 0.3s ease;
            border: 2px solid var(--primary);
            cursor: pointer;
        }
        
        .pricing-cta:hover {
            background: transparent;
            color: var(--primary);
        }
        
        /* CTA SECTION */
        .final-cta {
            background: linear-gradient(135deg, var(--dark) 0%, #2d2d2d 100%);
            color: white;
            text-align: center;
            padding: 80px 20px;
        }
        
        .final-cta h2 {
            font-size: 44px;
            margin-bottom: 20px;
        }
        
        .final-cta p {
            font-size: 18px;
            margin-bottom: 40px;
            color: #ddd;
        }
        
        /* FOOTER */
        footer {
            background: var(--dark);
            color: white;
            padding: 60px 20px 20px;
        }
        
        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 40px;
            margin-bottom: 40px;
        }
        
        .footer-section h3 {
            font-size: 18px;
            font-weight: 900;
            color: var(--primary);
            margin-bottom: 20px;
        }
        
        .footer-section a {
            color: #ccc;
            text-decoration: none;
            font-size: 14px;
            line-height: 2;
            transition: color 0.3s ease;
        }
        
        .footer-section a:hover {
            color: var(--primary);
        }
        
        .footer-contact {
            color: #ccc;
            font-size: 14px;
            line-height: 2;
        }
        
        .footer-contact strong {
            color: var(--primary);
        }
        
        .social-links {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }
        
        .social-links a {
            display: inline-flex;
            width: 45px;
            height: 45px;
            align-items: center;
            justify-content: center;
            background: #2d2d2d;
            border-radius: 50%;
            color: var(--primary);
            border: 2px solid var(--primary);
            font-weight: 700;
            transition: all 0.3s ease;
        }
        
        .social-links a:hover {
            background: var(--primary);
            color: var(--dark);
        }
        
        .footer-bottom {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid #333;
            color: #999;
            font-size: 13px;
        }
        
        /* CHAT WIDGET */
        .chat-widget {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 2000;
        }
        
        .chat-button {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, var(--primary) 0%, #ffed4e 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 28px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: pulse-button 2s infinite;
            border: none;
            transition: all 0.3s ease;
        }
        
        @keyframes pulse-button {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        
        .chat-button:hover {
            transform: scale(1.15);
        }
        
        .chat-window {
            position: absolute;
            bottom: 80px;
            right: 0;
            width: 380px;
            height: 500px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 40px rgba(0,0,0,0.2);
            display: none;
            flex-direction: column;
            border: 1px solid #eee;
        }
        
        .chat-window.active {
            display: flex;
        }
        
        .chat-header {
            background: linear-gradient(135deg, var(--dark) 0%, #2d2d2d 100%);
            color: white;
            padding: 20px;
            border-radius: 12px 12px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .chat-header h3 {
            margin: 0;
            font-size: 16px;
        }
        
        .chat-header .status {
            font-size: 12px;
            color: #aaa;
        }
        
        .chat-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
        }
        
        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .message {
            display: flex;
            gap: 10px;
            margin-bottom: 10px;
        }
        
        .message.bot {
            justify-content: flex-start;
        }
        
        .message.user {
            justify-content: flex-end;
        }
        
        .message-content {
            max-width: 70%;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 13px;
            line-height: 1.5;
        }
        
        .message.bot .message-content {
            background: #f0f0f0;
            color: var(--dark);
        }
        
        .message.user .message-content {
            background: var(--primary);
            color: var(--dark);
            font-weight: 500;
        }
        
        .chat-input {
            padding: 15px;
            border-top: 1px solid #eee;
            display: flex;
            gap: 10px;
        }
        
        .chat-input input {
            flex: 1;
            border: 1px solid #ddd;
            border-radius: 6px;
            padding: 10px;
            font-size: 13px;
            font-family: inherit;
        }
        
        .chat-input button {
            background: var(--primary);
            border: none;
            border-radius: 6px;
            padding: 10px 15px;
            cursor: pointer;
            font-weight: 700;
            color: var(--dark);
            transition: all 0.3s ease;
        }
        
        .chat-input button:hover {
            background: #ffed4e;
        }
        
        /* RESPONSIVE */
        @media (max-width: 768px) {
            nav {
                display: none;
            }
            
            .hero h1 {
                font-size: 36px;
            }
            
            .hero-stats {
                flex-direction: column;
                gap: 20px;
            }
            
            .section-title {
                font-size: 32px;
            }
            
            .pricing-card.featured {
                transform: scale(1);
            }
            
            .chat-window {
                width: 100%;
                height: 400px;
                right: -20px;
                bottom: 70px;
            }
        }
    </style>
</head>
<body>
    <!-- HEADER & NAVIGATION -->
    <header>
        <div class="header-container">
            <a href="#" class="logo">📚 Elevate Reads</a>
            <nav>
                <a href="#services">Services</a>
                <a href="#pricing">Pricing</a>
                <a href="#case-studies">Results</a>
                <a href="#contact">Contact</a>
                <a href="#" class="cta-header-btn">Book Call</a>
            </nav>
        </div>
    </header>
    
    <!-- HERO SECTION -->
    <section class="hero">
        <div class="hero-content">
            <h1>Turn Your Email List Into <span class="highlight">$100K+ Revenue</span></h1>
            <p class="hero-subtitle">Email Marketing Agency for Ecommerce Brands That Actually Converts</p>
            
            <div class="hero-stats">
                <div class="stat">
                    <div class="stat-number">40-60%</div>
                    <div class="stat-label">Open Rates (vs 25% avg)</div>
                </div>
                <div class="stat">
                    <div class="stat-number">200+</div>
                    <div class="stat-label">Clients Worldwide</div>
                </div>
                <div class="stat">
                    <div class="stat-number">$5M+</div>
                    <div class="stat-label">Revenue Generated</div>
                </div>
                <div class="stat">
                    <div class="stat-number">150-300%</div>
                    <div class="stat-label">Average ROI</div>
                </div>
            </div>
            
            <div class="hero-cta">
                <a href="#contact" class="btn-primary">👉 Get Free Email Audit</a>
                <a href="#pricing" class="btn-secondary">View All Services</a>
            </div>
        </div>
    </section>
    
    <!-- TRUST SECTION -->
    <section class="trust-section">
        <div class="container">
            <h2 class="section-title">Why 200+ Brands Trust Elevate Reads</h2>
            
            <div class="trust-grid">
                <div class="trust-card">
                    <div class="trust-icon">📊</div>
                    <div class="trust-title">Data-Driven Strategy</div>
                    <div class="trust-text">Every campaign optimized for maximum conversions using proven psychology & A/B testing.</div>
                </div>
                
                <div class="trust-card">
                    <div class="trust-icon">⚡</div>
                    <div class="trust-title">Fast Implementation</div>
                    <div class="trust-text">Custom setup delivered in 4 weeks. Launch faster than your competitors.</div>
                </div>
                
                <div class="trust-card">
                    <div class="trust-icon">🎯</div>
                    <div class="trust-title">Proven Results</div>
                    <div class="trust-text">150-300% average ROI. See case studies with real numbers from real clients.</div>
                </div>
                
                <div class="trust-card">
                    <div class="trust-icon">24/7</div>
                    <div class="trust-title">Always Available</div>
                    <div class="trust-text">24/7 chat support in English. Your dedicated account manager is always here.</div>
                </div>
                
                <div class="trust-card">
                    <div class="trust-icon">🔄</div>
                    <div class="trust-title">Monthly Optimization</div>
                    <div class="trust-text">Continuous improvement. We test, analyze, and optimize every single campaign.</div>
                </div>
                
                <div class="trust-card">
                    <div class="trust-icon">🌍</div>
                    <div class="trust-title">Global Expertise</div>
                    <div class="trust-text">Work with clients across USA, UK, Canada, Australia, and 50+ countries.</div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- SERVICES SECTION -->
    <section class="services-section" id="services">
        <div class="container">
            <h2 class="section-title">Our Service Tiers</h2>
            <p class="section-subtitle">From DIY templates to full-service agency management</p>
            
            <div class="services-grid">
                <!-- Tier 1: Templates -->
                <div class="service-card">
                    <span class="service-number">1</span>
                    <div class="service-icon">📝</div>
                    <div class="service-name">DIY Templates</div>
                    <div class="service-price">$79</div>
                    <div class="service-desc">4 professional email templates + conversion checklist</div>
                    <ul class="service-features">
                        <li>4 Premium Templates</li>
                        <li>Mobile Optimized</li>
                        <li>Customizable Design</li>
                        <li>Email Checklist</li>
                    </ul>
                    <a href="#contact" class="service-cta">Get Templates</a>
                </div>
                
                <!-- Tier 2: Email Audit -->
                <div class="service-card">
                    <span class="service-number">2</span>
                    <div class="service-icon">🔍</div>
                    <div class="service-name">Email Audit</div>
                    <div class="service-price">$299</div>
                    <div class="service-desc">Full analysis + strategy report + 30min strategy call</div>
                    <ul class="service-features">
                        <li>Email Performance Analysis</li>
                        <li>17-Point Strategy Report</li>
                        <li>Competitor Benchmarking</li>
                        <li>30-Min Strategy Call</li>
                    </ul>
                    <a href="#contact" class="service-cta">Book Audit</a>
                </div>
                
                <!-- Tier 3: Custom Setup -->
                <div class="service-card">
                    <span class="service-number">3</span>
                    <div class="service-icon">🎨</div>
                    <div class="service-name">Custom Setup</div>
                    <div class="service-price">$1,499</div>
                    <div class="service-desc">Done-for-you: design, copywriting, setup, training</div>
                    <ul class="service-features">
                        <li>4 Custom Templates</li>
                        <li>Email Copywriting</li>
                        <li>Mailchimp Setup</li>
                        <li>30 Days Support</li>
                    </ul>
                    <a href="#contact" class="service-cta">Start Project</a>
                </div>
                
                <!-- Tier 4: Monthly Retainer -->
                <div class="service-card">
                    <span class="service-number">4</span>
                    <div class="service-icon">📈</div>
                    <div class="service-name">Monthly Retainer</div>
                    <div class="service-price">$2,499/mo</div>
                    <div class="service-desc">Ongoing campaigns, optimization, analytics, strategy</div>
                    <ul class="service-features">
                        <li>8-12 Campaigns/Month</li>
                        <li>A/B Testing</li>
                        <li>Analytics Reports</li>
                        <li>2 Strategy Calls</li>
                    </ul>
                    <a href="#contact" class="service-cta">Hire Us</a>
                </div>
                
                <!-- Tier 5: Full Agency -->
                <div class="service-card">
                    <span class="service-number">5</span>
                    <div class="service-icon">🚀</div>
                    <div class="service-name">Full Agency</div>
                    <div class="service-price">$5,000+/mo</div>
                    <div class="service-desc">Complete email ecosystem + SMS + analytics + strategy</div>
                    <ul class="service-features">
                        <li>Everything Above +</li>
                        <li>SMS Campaigns</li>
                        <li>Custom Analytics</li>
                        <li>Dedicated Manager</li>
                    </ul>
                    <a href="#contact" class="service-cta">Schedule Call</a>
                </div>
            </div>
        </div>
    </section>
    
    <!-- WHY US SECTION -->
    <section class="why-us">
        <div class="container">
            <h2 class="section-title">Why We're Different</h2>
            
            <div class="features-list">
                <div class="feature-item">
                    <div class="feature-title">🎯 Conversion-Focused</div>
                    <div class="feature-text">Every email is designed to convert. We use psychological triggers, scarcity, FOMO, and social proof to drive action.</div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-title">📊 Data-Driven</div>
                    <div class="feature-text">A/B testing everything. Subject lines, send times, copy, designs—we optimize continuously based on real data.</div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-title">🚀 Fast Delivery</div>
                    <div class="feature-text">Custom setup in 4 weeks, not 4 months. We work efficiently and deliver on time, every time.</div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-title">💡 Strategic Partners</div>
                    <div class="feature-text">We're not just freelancers—we're strategic partners invested in your success. Your growth is our growth.</div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-title">🌍 Global Perspective</div>
                    <div class="feature-text">We work with brands across 50+ countries. We understand diverse markets and customer behaviors.</div>
                </div>
                
                <div class="feature-item">
                    <div class="feature-title">💬 Always Available</div>
                    <div class="feature-text">24/7 chat support in English. No waiting around. Get answers when you need them most.</div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- CASE STUDIES / TESTIMONIALS -->
    <section class="testimonials">
        <div class="container">
            <h2 class="section-title">Real Results From Real Clients</h2>
            
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                    <div class="testimonial-text">"Elevate Reads increased our email revenue by 180% in just 6 months. Their templates are beautiful and their strategy is spot-on. Best investment we made."</div>
                    <div class="testimonial-author">Sarah Mitchell</div>
                    <div class="testimonial-role">Founder, FashionHub Ecommerce</div>
                </div>
                
                <div class="testimonial-card">
                    <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                    <div class="testimonial-text">"From 20% to 55% open rates. Elevate Reads knows exactly how to write copy that converts. Their team is professional and always available when we need them."</div>
                    <div class="testimonial-author">Marcus Johnson</div>
                    <div class="testimonial-role">CEO, DigitalProducts Co</div>
                </div>
                
                <div class="testimonial-card">
                    <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
                    <div class="testimonial-text">"We've tried 3 agencies before. Elevate Reads is the first one that actually delivered results. Their monthly optimization is incredible. Worth every penny."</div>
                    <div class="testimonial-author">Lisa Chen</div>
                    <div class="testimonial-role">Marketing Manager, TechStore Inc</div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- PRICING SECTION -->
    <section class="pricing-section" id="pricing">
        <div class="container">
            <h2 class="section-title">Simple, Transparent Pricing</h2>
            <p class="section-subtitle">No hidden fees. No surprises. Just results.</p>
            
            <div class="pricing-table">
                <div class="pricing-card">
                    <div class="pricing-name">Templates</div>
                    <div class="pricing-amount">$79</div>
                    <div class="pricing-period">One-time</div>
                    <ul class="pricing-features">
                        <li>4 Professional Templates</li>
                        <li>Mobile Responsive</li>
                        <li>Mailchimp Compatible</li>
                        <li>Email Checklist</li>
                    </ul>
                    <a href="#contact" class="pricing-cta">Get Templates →</a>
                </div>
                
                <div class="pricing-card">
                    <div class="pricing-name">Email Audit</div>
                    <div class="pricing-amount">$299</div>
                    <div class="pricing-period">One-time</div>
                    <ul class="pricing-features">
                        <li>Full Email Analysis</li>
                        <li>Strategy Report</li>
                        <li>Competitor Comparison</li>
                        <li>30-Min Call</li>
                    </ul>
                    <a href="#contact" class="pricing-cta">Book Audit →</a>
                </div>
                
                <div class="pricing-card featured">
                    <div class="pricing-badge">MOST POPULAR</div>
                    <div class="pricing-name">Custom Setup</div>
                    <div class="pricing-amount">$1,499</div>
                    <div class="pricing-period">Project-based</div>
                    <ul class="pricing-features">
                        <li>4 Custom Templates</li>
                        <li>Email Copywriting</li>
                        <li>Full Integration</li>
                        <li>30 Days Support</li>
                    </ul>
                    <a href="#contact" class="pricing-cta">Start Project →</a>
                </div>
                
                <div class="pricing-card">
                    <div class="pricing-name">Monthly Retainer</div>
                    <div class="pricing-amount">$2,499</div>
                    <div class="pricing-period">Per month</div>
                    <ul class="pricing-features">
                        <li>8-12 Campaigns</li>
                        <li>Full Optimization</li>
                        <li>Weekly Reports</li>
                        <li>2 Strategy Calls</li>
                    </ul>
                    <a href="#contact" class="pricing-cta">Hire Us →</a>
                </div>
            </div>
        </div>
    </section>
    
    <!-- FINAL CTA -->
    <section class="final-cta">
        <div class="container">
            <h2>Ready to 3x Your Email Revenue?</h2>
            <p>Join 200+ brands that are generating $100K+ from email marketing</p>
            <a href="#contact" class="btn-primary">👉 Book Your Free Strategy Call</a>
        </div>
    </section>
    
    <!-- FOOTER -->
    <footer id="contact">
        <div class="footer-content">
            <!-- Company Info -->
            <div class="footer-section">
                <h3>Elevate Reads</h3>
                <p>Email Marketing Agency specializing in high-converting email campaigns for ecommerce brands worldwide.</p>
                <div class="social-links">
                    <a href="https://facebook.com/elevatereads" target="_blank">f</a>
                    <a href="https://instagram.com/elevatereads" target="_blank">📷</a>
                    <a href="https://twitter.com/elevatereads" target="_blank">𝕏</a>
                    <a href="https://linkedin.com/company/elevatereads" target="_blank">in</a>
                </div>
            </div>
            
            <!-- Services -->
            <div class="footer-section">
                <h3>Services</h3>
                <a href="#services">Email Templates</a>
                <a href="#services">Email Audit</a>
                <a href="#services">Custom Setup</a>
                <a href="#services">Monthly Retainer</a>
                <a href="#services">Full Agency</a>
            </div>
            
            <!-- Company -->
            <div class="footer-section">
                <h3>Company</h3>
                <a href="#">About Us</a>
                <a href="#">How It Works</a>
                <a href="#">Case Studies</a>
                <a href="#">Blog</a>
                <a href="#">Contact</a>
            </div>
            
            <!-- Contact Info -->
            <div class="footer-section">
                <h3>Contact Us</h3>
                <div class="footer-contact">
                    <p><strong>Email:</strong><br>support@elevatereads.com</p>
                    <p><strong>Phone:</strong><br>+1 (888) 555-0123</p>
                    <p><strong>Hours:</strong><br>24/7 Chat Support Available</p>
                </div>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p>&copy; 2026 Elevate Reads. All rights reserved. | <a href="#" style="color: var(--primary); text-decoration: none;">Privacy Policy</a> | <a href="#" style="color: var(--primary); text-decoration: none;">Terms of Service</a></p>
        </div>
    </footer>
    
    <!-- CHAT WIDGET -->
    <div class="chat-widget">
        <button class="chat-button" onclick="toggleChat()">💬</button>
        <div class="chat-window" id="chatWindow">
            <div class="chat-header">
                <div>
                    <h3>Elevate Reads Support</h3>
                    <div class="chat-header .status">🟢 Always Online</div>
                </div>
                <button class="chat-close" onclick="toggleChat()">✕</button>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="message bot">
                    <div class="message-content">Hi there! 👋 Welcome to Elevate Reads. How can we help you today?</div>
                </div>
                <div class="message bot">
                    <div class="message-content">Looking for email templates, a free audit, or want to discuss your email strategy?</div>
                </div>
            </div>
            <div class="chat-input">
                <input type="text" id="chatInput" placeholder="Type your message..." onkeypress="handleChatKeypress(event)">
                <button onclick="sendMessage()">Send</button>
            </div>
        </div>
    </div>
    
    <script>
        function toggleChat() {
            const chatWindow = document.getElementById('chatWindow');
            chatWindow.classList.toggle('active');
        }
        
        function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            
            if (!message) return;
            
            const chatMessages = document.getElementById('chatMessages');
            
            // Add user message
            const userMessage = document.createElement('div');
            userMessage.className = 'message user';
            userMessage.innerHTML = `<div class="message-content">${message}</div>`;
            chatMessages.appendChild(userMessage);
            
            input.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Bot response (simulated)
            setTimeout(() => {
                const botMessage = document.createElement('div');
                botMessage.className = 'message bot';
                
                const responses = [
                    "Great question! Let me connect you with our team →",
                    "I understand. Would you like to book a free strategy call?",
                    "Perfect! We can help with that. Let's chat more →",
                    "Thanks for reaching out! How many subscribers do you have?"
                ];
                
                botMessage.innerHTML = `<div class="message-content">${responses[Math.floor(Math.random() * responses.length)]}</div>`;
                chatMessages.appendChild(botMessage);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 500);
        }
        
        function handleChatKeypress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    </script>
</body>
</html>
