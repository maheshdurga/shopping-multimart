
import re

# ============================================================
# REVIEWS SECTION HTML BLOCK
# ============================================================
html_section = r"""
    <!-- ========================================
         CUSTOMER REVIEWS SECTION
         Infinite two-row marquee on golden bg
    ======================================== -->
    <section class="reviews-section" id="reviews-section" aria-label="Customer Reviews">
      <div class="reviews-section-inner">

        <!-- Section Header -->
        <div class="reviews-header">
          <span class="reviews-badge">WHAT PEOPLE SAY</span>
          <h2 class="reviews-title">Loved by Thousands of Shoppers</h2>
          <p class="reviews-subtitle">Real reviews from real customers who shop with us every day.</p>
        </div>

        <!-- ROW 1 — scrolls left -->
        <div class="reviews-marquee-wrap">
          <div class="reviews-track reviews-track--left">

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Absolutely love shopping here! The product quality exceeded my expectations and delivery was lightning fast.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#E9C46A;">S</div>
                <div class="review-author-info">
                  <span class="review-name">Sarah Thompson</span>
                  <span class="review-role">Project Manager</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I was skeptical at first, but this store saved me hours of searching. The curated selection is a game-changer.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#90BE6D;">M</div>
                <div class="review-author-info">
                  <span class="review-name">Michael Chen</span>
                  <span class="review-role">Software Developer</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
              <p class="review-text">&ldquo;The ability to find everything in one place is unmatched. It&rsquo;s like having a personal shopper 24/7.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#F4A261;">E</div>
                <div class="review-author-info">
                  <span class="review-name">Emily Rodriguez</span>
                  <span class="review-role">Data Analyst</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Best online shopping experience I&rsquo;ve had. The deals are real and the checkout process is seamless.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#9FA0FF;">A</div>
                <div class="review-author-info">
                  <span class="review-name">Alex Freeman</span>
                  <span class="review-role">Business Owner</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Returns are hassle-free and customer support actually responds. Rare to find this level of service online.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#DC9B9B;">J</div>
                <div class="review-author-info">
                  <span class="review-name">Jessica Wang</span>
                  <span class="review-role">Interior Designer</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I love how the platform learns my preferences. Recommendations get better every visit &mdash; truly smart shopping.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#C0E1D2;">R</div>
                <div class="review-author-info">
                  <span class="review-name">Ryan Patel</span>
                  <span class="review-role">Marketing Lead</span>
                </div>
              </div>
            </div>

            <!-- DUPLICATE SET for seamless loop -->
            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Absolutely love shopping here! The product quality exceeded my expectations and delivery was lightning fast.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#E9C46A;">S</div>
                <div class="review-author-info">
                  <span class="review-name">Sarah Thompson</span>
                  <span class="review-role">Project Manager</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I was skeptical at first, but this store saved me hours of searching. The curated selection is a game-changer.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#90BE6D;">M</div>
                <div class="review-author-info">
                  <span class="review-name">Michael Chen</span>
                  <span class="review-role">Software Developer</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
              <p class="review-text">&ldquo;The ability to find everything in one place is unmatched. It&rsquo;s like having a personal shopper 24/7.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#F4A261;">E</div>
                <div class="review-author-info">
                  <span class="review-name">Emily Rodriguez</span>
                  <span class="review-role">Data Analyst</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Best online shopping experience I&rsquo;ve had. The deals are real and the checkout process is seamless.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#9FA0FF;">A</div>
                <div class="review-author-info">
                  <span class="review-name">Alex Freeman</span>
                  <span class="review-role">Business Owner</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Returns are hassle-free and customer support actually responds. Rare to find this level of service online.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#DC9B9B;">J</div>
                <div class="review-author-info">
                  <span class="review-name">Jessica Wang</span>
                  <span class="review-role">Interior Designer</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I love how the platform learns my preferences. Recommendations get better every visit &mdash; truly smart shopping.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#C0E1D2;">R</div>
                <div class="review-author-info">
                  <span class="review-name">Ryan Patel</span>
                  <span class="review-role">Marketing Lead</span>
                </div>
              </div>
            </div>

          </div><!-- /.reviews-track ROW 1 -->
        </div><!-- /.reviews-marquee-wrap ROW 1 -->

        <!-- ROW 2 — scrolls right (reverse) -->
        <div class="reviews-marquee-wrap">
          <div class="reviews-track reviews-track--right">

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I&rsquo;ve never seen a shopping platform this user-friendly. It integrated seamlessly into my daily routine from day one.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#9FA0FF;">D</div>
                <div class="review-author-info">
                  <span class="review-name">David Patel</span>
                  <span class="review-role">IT Consultant</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;This shop has boosted my gifting game tenfold. The variety and quality are spot-on and so helpful!&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#DC9B9B;">O</div>
                <div class="review-author-info">
                  <span class="review-name">Olivia Harper</span>
                  <span class="review-role">Marketing Specialist</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;The customer support and product range is phenomenal. It understands my needs and delivers results every single time.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#E9C46A;">J</div>
                <div class="review-author-info">
                  <span class="review-name">James Carter</span>
                  <span class="review-role">Operations Manager</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
              <p class="review-text">&ldquo;Shipping was faster than expected and the packaging was beautiful. This is my go-to store from now on.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#90BE6D;">P</div>
                <div class="review-author-info">
                  <span class="review-name">Priya Sharma</span>
                  <span class="review-role">Lifestyle Blogger</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;The product descriptions are accurate and honest. No surprises when items arrive &mdash; exactly what was shown.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#F4A261;">T</div>
                <div class="review-author-info">
                  <span class="review-name">Tom Nguyen</span>
                  <span class="review-role">Freelance Designer</span>
                </div>
              </div>
            </div>

            <div class="review-card">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Flash sales and exclusive deals are genuinely good. I&rsquo;ve saved hundreds since I started shopping here.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#C0E1D2;">L</div>
                <div class="review-author-info">
                  <span class="review-name">Laura Kim</span>
                  <span class="review-role">Financial Advisor</span>
                </div>
              </div>
            </div>

            <!-- DUPLICATE SET for seamless loop -->
            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;I&rsquo;ve never seen a shopping platform this user-friendly. It integrated seamlessly into my daily routine from day one.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#9FA0FF;">D</div>
                <div class="review-author-info">
                  <span class="review-name">David Patel</span>
                  <span class="review-role">IT Consultant</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;This shop has boosted my gifting game tenfold. The variety and quality are spot-on and so helpful!&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#DC9B9B;">O</div>
                <div class="review-author-info">
                  <span class="review-name">Olivia Harper</span>
                  <span class="review-role">Marketing Specialist</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;The customer support and product range is phenomenal. It understands my needs and delivers results every single time.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#E9C46A;">J</div>
                <div class="review-author-info">
                  <span class="review-name">James Carter</span>
                  <span class="review-role">Operations Manager</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</div>
              <p class="review-text">&ldquo;Shipping was faster than expected and the packaging was beautiful. This is my go-to store from now on.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#90BE6D;">P</div>
                <div class="review-author-info">
                  <span class="review-name">Priya Sharma</span>
                  <span class="review-role">Lifestyle Blogger</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;The product descriptions are accurate and honest. No surprises when items arrive &mdash; exactly what was shown.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#F4A261;">T</div>
                <div class="review-author-info">
                  <span class="review-name">Tom Nguyen</span>
                  <span class="review-role">Freelance Designer</span>
                </div>
              </div>
            </div>

            <div class="review-card" aria-hidden="true">
              <div class="review-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p class="review-text">&ldquo;Flash sales and exclusive deals are genuinely good. I&rsquo;ve saved hundreds since I started shopping here.&rdquo;</p>
              <div class="review-author">
                <div class="review-avatar" style="background:#C0E1D2;">L</div>
                <div class="review-author-info">
                  <span class="review-name">Laura Kim</span>
                  <span class="review-role">Financial Advisor</span>
                </div>
              </div>
            </div>

          </div><!-- /.reviews-track ROW 2 -->
        </div><!-- /.reviews-marquee-wrap ROW 2 -->

      </div><!-- /.reviews-section-inner -->
    </section>
    <!-- /CUSTOMER REVIEWS SECTION -->
"""

# ============================================================
# REVIEWS SECTION CSS BLOCK
# ============================================================
css_section = r"""
/* ============================================================
   CUSTOMER REVIEWS SECTION — Infinite Marquee on Golden BG
   ============================================================ */

:root {
  --reviews-speed-row1: 38s;
  --reviews-speed-row2: 44s;
}

.reviews-section {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(135deg, #FFF8E7 0%, #FDF3D0 30%, #FEF0C2 60%, #FDF3D0 100%);
  padding: 72px 0 80px;
}

.reviews-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 15% 25%, rgba(234, 179, 8, 0.12) 0%, transparent 50%),
    radial-gradient(circle at 85% 70%, rgba(234, 179, 8, 0.10) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.4) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}

.reviews-section-inner {
  position: relative;
  z-index: 1;
}

/* Section Header */
.reviews-header {
  text-align: center;
  margin-bottom: 52px;
  padding: 0 20px;
}

.reviews-badge {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #B45309;
  background: rgba(234, 179, 8, 0.18);
  border: 1px solid rgba(234, 179, 8, 0.4);
  border-radius: 999px;
  padding: 5px 16px;
  margin-bottom: 14px;
}

.reviews-title {
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-weight: 800;
  color: #1C1917;
  margin: 0 0 10px;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.reviews-subtitle {
  font-size: 1rem;
  color: #78716C;
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.6;
}

/* ---- Marquee wrapper ---- */
.reviews-marquee-wrap {
  position: relative;
  width: 100%;
  overflow: hidden;
  margin-bottom: 20px;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
  mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
}

.reviews-marquee-wrap:last-child {
  margin-bottom: 0;
}

.reviews-marquee-wrap:hover .reviews-track {
  animation-play-state: paused;
}

/* ---- Tracks ---- */
.reviews-track {
  display: flex;
  gap: 18px;
  width: max-content;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  padding: 12px 0;
}

.reviews-track--left {
  animation-name: reviews-marquee-left;
  animation-duration: var(--reviews-speed-row1);
}

.reviews-track--right {
  animation-name: reviews-marquee-right;
  animation-duration: var(--reviews-speed-row2);
}

@keyframes reviews-marquee-left {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes reviews-marquee-right {
  0%   { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

/* ---- Individual Review Card ---- */
.review-card {
  flex-shrink: 0;
  width: 310px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(234, 179, 8, 0.28);
  border-radius: 20px;
  padding: 24px 24px 20px;
  box-shadow:
    0 4px 20px rgba(180, 120, 0, 0.08),
    0 1px 4px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}

.review-card:hover {
  transform: translateY(-5px);
  box-shadow:
    0 14px 38px rgba(180, 120, 0, 0.14),
    0 2px 8px rgba(0, 0, 0, 0.06);
}

.review-stars {
  font-size: 1.25rem;
  color: #EAB308;
  letter-spacing: 2px;
  line-height: 1;
}

.review-text {
  font-size: 0.925rem;
  color: #292524;
  line-height: 1.65;
  margin: 0;
  flex: 1;
}

.review-author {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.review-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 800;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}

.review-author-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.review-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #1C1917;
  line-height: 1;
}

.review-role {
  font-size: 0.78rem;
  color: #B45309;
  font-weight: 500;
  line-height: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .reviews-section { padding: 52px 0 60px; }
  .review-card { width: 270px; padding: 20px; }
  .reviews-title { font-size: 1.5rem; }
  :root {
    --reviews-speed-row1: 28s;
    --reviews-speed-row2: 34s;
  }
}

@media (max-width: 480px) {
  .review-card { width: 240px; padding: 18px; }
  .reviews-track { gap: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .reviews-track {
    animation: none !important;
    overflow-x: auto;
  }
}
"""

# ============================================================
# Insert HTML into index.html after the New Studio Additions </section>
# ============================================================
INDEX_PATH = r'd:/Product website/index.html'
CSS_PATH = r'd:/Product website/css/style.css'

with open(INDEX_PATH, 'r', encoding='utf-8') as f:
    html_content = f.read()

# The New Studio Additions section ends at the first </section> after "New Studio Additions"
# We'll find the specific closing tag after the new-arrivals-container
INSERTION_MARKER = '    </section>\n  </main>'
replacement = '    </section>\n' + html_section + '\n  </main>'

if INSERTION_MARKER in html_content:
    new_html = html_content.replace(INSERTION_MARKER, replacement, 1)
    with open(INDEX_PATH, 'w', encoding='utf-8') as f:
        f.write(new_html)
    print('SUCCESS: HTML inserted into index.html')
else:
    print('ERROR: Insertion marker not found in index.html')
    # Debug: show what's around line 673
    lines = html_content.splitlines()
    for i in range(670, 680):
        print(f'{i+1}: {repr(lines[i])}')

# ============================================================
# Append CSS to style.css
# ============================================================
with open(CSS_PATH, 'r', encoding='utf-8') as f:
    css_content = f.read()

if 'reviews-section' not in css_content:
    with open(CSS_PATH, 'a', encoding='utf-8') as f:
        f.write('\n' + css_section)
    print('SUCCESS: CSS appended to style.css')
else:
    print('NOTE: reviews-section CSS already exists in style.css')
