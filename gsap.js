/* ============================================================
   GSAP 3.13+ CENTRAL CONFIGURATION & ANIMATION CONTROLLER
   Plugins: ScrollTrigger, ScrollSmoother, SplitText, ScrambleTextPlugin,
            DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, Flip,
            Observer, InertiaPlugin
   ============================================================ */
(function () {
  if (typeof window === 'undefined' || typeof gsap === 'undefined') return;

  // Register each configured plugin once
  var pluginsToRegister = [
    typeof DrawSVGPlugin !== 'undefined' ? DrawSVGPlugin : null,
    typeof Flip !== 'undefined' ? Flip : null,
    typeof InertiaPlugin !== 'undefined' ? InertiaPlugin : null,
    typeof MotionPathPlugin !== 'undefined' ? MotionPathPlugin : null,
    typeof MorphSVGPlugin !== 'undefined' ? MorphSVGPlugin : null,
    typeof Observer !== 'undefined' ? Observer : null,
    typeof ScrambleTextPlugin !== 'undefined' ? ScrambleTextPlugin : null,
    typeof ScrollTrigger !== 'undefined' ? ScrollTrigger : null,
    typeof ScrollSmoother !== 'undefined' ? ScrollSmoother : null,
    typeof SplitText !== 'undefined' ? SplitText : null
  ].filter(Boolean);

  if (pluginsToRegister.length) {
    gsap.registerPlugin.apply(gsap, pluginsToRegister);
  }

  gsap.config({ nullTargetWarn: false });

  var mm = gsap.matchMedia();

  // ------------------------------------------------------------
  // 1. REDUCED MOTION FALLBACK (immediate visibility, no motion)
  // ------------------------------------------------------------
  mm.add('(prefers-reduced-motion: reduce)', function () {
    var intro = document.getElementById('signature-intro');
    if (intro) {
      intro.style.display = 'none';
      document.body.style.overflow = '';
    }

    var certSection = document.getElementById('certificates');
    if (certSection) certSection.classList.add('cert-revealed');

    gsap.set('#certificates .cert-reveal, #certificates .washi-tape-strip, .scribble-underline path', {
      clearProps: 'all',
      opacity: 1
    });

    initPipScrollAndFlip(false);
  });

  // ------------------------------------------------------------
  // 2. FULL MOTION EXPERIENCE
  // ------------------------------------------------------------
  mm.add('(prefers-reduced-motion: no-preference)', function () {
    var smoother = null;

    // --- ScrollSmoother (desktop & pointer devices) ---
    if (typeof ScrollSmoother !== 'undefined' && document.getElementById('smooth-wrapper')) {
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.05,
        effects: true,
        smoothTouch: 0.1
      });

      // Smooth anchor navigation through ScrollSmoother
      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
          var id = anchor.getAttribute('href');
          if (!id || id === '#') return;
          var target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            smoother.scrollTo(target, true, 'top 72px');
          }
        });
      });
    }

    // --- Signature Intro (DrawSVG + MotionPath + MorphSVG) ---
    runSignatureIntro(function onIntroDone() {
      runHeroAnimations();
    });

    // --- Section Headings (SplitText + ScrambleTextPlugin) ---
    initSectionHeadings();

    // --- Skills Atelier (GSAP kinetic rows + Observer velocity) ---
    initSkillsAtelier();

    // --- Featured Project & Contact Reveals (ScrollTrigger) ---
    initProjectAndContactReveals();

    // --- Certificates & Milestones (ScrollTrigger + Polaroid Float) ---
    initCertificatesAnimations();

    // --- Single Persistent Pip (ScrollTrigger + Flip) ---
    initPipScrollAndFlip(true);

    return function cleanup() {
      if (smoother) smoother.kill();
    };
  });

  // ============================================================
  // SIGNATURE INTRO (DrawSVGPlugin + MotionPathPlugin + MorphSVG)
  // ============================================================
  function runSignatureIntro(onDone) {
    var introOverlay = document.getElementById('signature-intro');
    var path = document.getElementById('signature-path');
    var pipGroup = document.getElementById('intro-pip-group');
    var star = document.getElementById('signature-star');
    var starPath = star ? star.querySelector('path') : null;
    var skipBtn = document.getElementById('intro-skip-btn');
    var eyesWriting = document.getElementById('pip-eyes-writing');
    var eyesHappy = document.getElementById('pip-eyes-happy');
    var leftFlipper = document.getElementById('pip-left-flipper');

    var introSeen = false;
    try {
      introSeen = !!sessionStorage.getItem('safwana_intro_played');
    } catch (e) {}

    if (!introOverlay || !path || !pipGroup || introSeen) {
      if (introOverlay) introOverlay.style.display = 'none';
      document.body.style.overflow = '';
      if (onDone) onDone();
      return;
    }

    document.body.style.overflow = 'hidden';
    introOverlay.classList.add('intro-active');

    var rawPath = typeof MotionPathPlugin !== 'undefined'
      ? MotionPathPlugin.getRawPath(path)
      : null;
    if (rawPath) {
      MotionPathPlugin.cacheRawPathMeasurements(rawPath);
    }

    // Prepare star for MorphSVG bloom (from tiny ink dot to 4-point star)
    var finalStarD = starPath ? starPath.getAttribute('d') : '';
    var dotD = 'M 0 -1.5 C 0.8 -1.5, 1.5 -0.8, 1.5 0 C 1.5 0.8, 0.8 1.5, 0 1.5 C -0.8 1.5, -1.5 0.8, -1.5 0 C -1.5 -0.8, -0.8 -1.5, 0 -1.5 Z';
    if (starPath && typeof MorphSVGPlugin !== 'undefined') {
      gsap.set(starPath, { attr: { d: dotD } });
    }

    var state = { progress: 0 };
    var dismissed = false;

    function updatePipOnPath(prog) {
      var pt = rawPath
        ? MotionPathPlugin.getPositionOnPath(rawPath, prog, false)
        : path.getPointAtLength(prog * path.getTotalLength());
      var waddle = Math.sin(prog * Math.PI * 10) * 2.5;
      pipGroup.setAttribute(
        'transform',
        'translate(' + (pt.x - 70) + ',' + (pt.y - 45.5) + ') scale(0.72) rotate(' + waddle.toFixed(2) + ' 100 65)'
      );
      return pt;
    }

    updatePipOnPath(0);

    var tl = gsap.timeline({
      delay: 0.2,
      onComplete: function () {
        if (dismissed) return;
        var endPt = updatePipOnPath(1);
        pipGroup.setAttribute(
          'transform',
          'translate(' + (endPt.x - 76) + ',' + (endPt.y - 52) + ') scale(0.72)'
        );
        if (eyesWriting) eyesWriting.style.display = 'none';
        if (eyesHappy) eyesHappy.style.display = 'block';
        if (leftFlipper) {
          gsap.to(leftFlipper, {
            rotation: -22,
            svgOrigin: '31 73',
            duration: 0.35,
            ease: 'back.out(2)'
          });
        }

        if (star) {
          gsap.to(star, {
            attr: { transform: 'translate(512, 116) scale(1)' },
            duration: 0.45,
            ease: 'back.out(2)'
          });
          if (starPath && finalStarD && typeof MorphSVGPlugin !== 'undefined') {
            gsap.to(starPath, {
              morphSVG: finalStarD,
              duration: 0.45,
              ease: 'power2.out'
            });
          }
        }

        gsap.delayedCall(0.65, function () {
          dismissIntro(false);
        });
      }
    });

    tl.fromTo(
      path,
      { drawSVG: '0%' },
      { drawSVG: '100%', duration: 2.25, ease: 'power2.inOut' },
      0
    ).to(
      state,
      {
        progress: 1,
        duration: 2.25,
        ease: 'power2.inOut',
        onUpdate: function () {
          updatePipOnPath(state.progress);
        }
      },
      0
    );

    function dismissIntro(immediate) {
      if (dismissed) return;
      dismissed = true;
      tl.kill();
      document.removeEventListener('keydown', onIntroKey);

      try {
        sessionStorage.setItem('safwana_intro_played', 'true');
      } catch (e) {}

      if (immediate) {
        introOverlay.style.display = 'none';
        document.body.style.overflow = '';
        if (onDone) onDone();
        return;
      }

      gsap.to(introOverlay, {
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        onComplete: function () {
          if (introOverlay.parentNode) introOverlay.parentNode.removeChild(introOverlay);
          document.body.style.overflow = '';
          if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
          if (onDone) onDone();
        }
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        dismissIntro(false);
      });
    }

    introOverlay.addEventListener('click', function () {
      dismissIntro(false);
    });

    function onIntroKey(e) {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismissIntro(false);
      }
    }
    document.addEventListener('keydown', onIntroKey);
  }

  // ============================================================
  // HERO ANIMATIONS (SplitText + DrawSVG + MorphSVG + ScrambleText)
  // ============================================================
  function runHeroAnimations() {
    var heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    var heroLabel = document.querySelector('.hero-name-label');
    if (heroLabel && typeof ScrambleTextPlugin !== 'undefined') {
      var labelText = heroLabel.textContent.trim();
      heroTl.fromTo(
        heroLabel,
        { opacity: 0.4 },
        {
          opacity: 1,
          duration: 0.85,
          scrambleText: { text: labelText, chars: '01//•', speed: 0.65 }
        },
        0
      );
    }

    var headline = document.querySelector('.hero-headline');
    if (headline && typeof SplitText !== 'undefined') {
      var splitHero = new SplitText(headline, { type: 'words' });
      heroTl.from(
        splitHero.words,
        {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08
        },
        0.05
      );
    }

    var scribblePath = document.querySelector('.scribble-underline path');
    if (scribblePath && typeof DrawSVGPlugin !== 'undefined') {
      heroTl.fromTo(
        scribblePath,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.75, ease: 'power2.out' },
        0.35
      );

      // Interactive MorphSVG flourish on hover
      var highlight = document.querySelector('.highlight-artistic');
      if (highlight && typeof MorphSVGPlugin !== 'undefined') {
        var originalD = scribblePath.getAttribute('d');
        var waveD = 'M2,7 C30,13 70,1 98,8';
        highlight.addEventListener('mouseenter', function () {
          gsap.to(scribblePath, { morphSVG: waveD, duration: 0.35, ease: 'power2.out' });
        });
        highlight.addEventListener('mouseleave', function () {
          gsap.to(scribblePath, { morphSVG: originalD, duration: 0.4, ease: 'elastic.out(1, 0.5)' });
        });
      }
    }

    var sprigPaths = document.querySelectorAll('.botanical-sprig path');
    if (sprigPaths.length && typeof DrawSVGPlugin !== 'undefined') {
      heroTl.fromTo(
        sprigPaths,
        { drawSVG: '0%' },
        { drawSVG: '100%', duration: 0.9, stagger: 0.1, ease: 'power2.out' },
        0.4
      );
    }

    var portrait = document.querySelector('.portrait-composition');
    if (portrait) {
      heroTl.from(
        portrait,
        { y: 20, opacity: 0, rotation: -1.5, duration: 0.75 },
        0.2
      );
    }
  }

  // ============================================================
  // SECTION HEADINGS (SplitText + ScrambleTextPlugin + ScrollTrigger)
  // ============================================================
  function initSectionHeadings() {
    document.querySelectorAll('.section-title').forEach(function (title) {
      if (typeof SplitText === 'undefined') return;
      var split = new SplitText(title, { type: 'words' });
      gsap.from(split.words, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 86%',
          once: true
        }
      });
    });

    if (typeof ScrambleTextPlugin !== 'undefined') {
      document.querySelectorAll('.section-eyebrow, .project-issue-label').forEach(function (label) {
        var finalTxt = label.textContent.trim();
        gsap.to(label, {
          duration: 0.85,
          scrambleText: { text: finalTxt, chars: '0123456789//·', speed: 0.6 },
          scrollTrigger: {
            trigger: label,
            start: 'top 88%',
            once: true
          }
        });
      });
    }
  }

  // ============================================================
  // SKILLS ATELIER (GSAP Kinetic Rows + Observer + ScrambleText)
  // ============================================================
  function initSkillsAtelier() {
    var topRow = document.querySelector('.skills-row-top');
    var bottomRow = document.querySelector('.skills-row-bottom');
    var box = document.querySelector('.skills-atelier-box');
    if (!topRow || !bottomRow) return;

    var topTween = gsap.fromTo(
      topRow,
      { x: 36 },
      { x: -36, duration: 8.5, ease: 'sine.inOut', repeat: -1, yoyo: true }
    );
    var bottomTween = gsap.fromTo(
      bottomRow,
      { x: -36 },
      { x: 36, duration: 8.5, ease: 'sine.inOut', repeat: -1, yoyo: true }
    );

    if (box) {
      box.addEventListener('mouseenter', function () {
        gsap.to([topTween, bottomTween], { timeScale: 0, duration: 0.35 });
      });
      box.addEventListener('mouseleave', function () {
        gsap.to([topTween, bottomTween], { timeScale: 1, duration: 0.45 });
      });
    }

    // Observer boosts kinetic drift gently with scroll velocity
    if (typeof Observer !== 'undefined') {
      Observer.create({
        target: window,
        type: 'wheel,touch',
        onChangeY: function (self) {
          var boost = gsap.utils.clamp(1, 3.2, 1 + Math.abs(self.velocityY) / 900);
          gsap.to([topTween, bottomTween], {
            timeScale: boost,
            duration: 0.2,
            overwrite: 'auto',
            onComplete: function () {
              gsap.to([topTween, bottomTween], { timeScale: 1, duration: 0.8, ease: 'power2.out' });
            }
          });
        }
      });
    }

    // Terminal scramble on specimen card hover
    if (typeof ScrambleTextPlugin !== 'undefined') {
      document.querySelectorAll('.specimen-card').forEach(function (card) {
        var tag = card.querySelector('.specimen-tag');
        if (!tag) return;
        var originalTag = tag.textContent.trim();
        card.addEventListener('mouseenter', function () {
          gsap.to(tag, {
            duration: 0.4,
            scrambleText: { text: originalTag, chars: '0123456789//', speed: 0.7 }
          });
        });
      });
    }
  }

  // ============================================================
  // PROJECT & CONTACT REVEALS (ScrollTrigger)
  // ============================================================
  function initProjectAndContactReveals() {
    var projectCard = document.querySelector('.project-editorial-card');
    if (projectCard) {
      gsap.from(projectCard, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: projectCard,
          start: 'top 84%',
          once: true
        }
      });
    }

    var contactCards = document.querySelectorAll('.stationery-card');
    if (contactCards.length) {
      gsap.from(contactCards, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-cards-grid',
          start: 'top 85%',
          once: true
        }
      });
    }
  }

  // ============================================================
  // CERTIFICATES & MILESTONES (ScrollTrigger + Polaroid Float)
  // ============================================================
  function initCertificatesAnimations() {
    var certSection = document.getElementById('certificates');
    var reveals = gsap.utils.toArray('#certificates .cert-reveal');
    if (!certSection || !reveals.length) return;

    gsap.set(reveals, { opacity: 0, y: 24 });

    ScrollTrigger.batch(reveals, {
      start: 'top 86%',
      once: true,
      onEnter: function (batch) {
        certSection.classList.add('cert-revealed');
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'y,opacity'
        });

        batch.forEach(function (card, idx) {
          var tape = card.querySelector('.washi-tape-strip');
          if (tape) {
            gsap.fromTo(
              tape,
              { opacity: 0 },
              { opacity: 1, duration: 0.4, delay: 0.18 + idx * 0.08, ease: 'power2.out' }
            );
          }
          var mono = card.querySelector('.milestone-mono');
          if (mono && typeof ScrambleTextPlugin !== 'undefined') {
            var txt = mono.textContent.trim();
            gsap.to(mono, {
              duration: 0.7,
              delay: 0.1 + idx * 0.08,
              scrambleText: { text: txt, chars: '0123456789·', speed: 0.65 }
            });
          }
        });
      }
    });

    // Gentle Polaroid float driven by GSAP (pauses on hover)
    var polaroid = document.querySelector('.milestone-polaroid');
    if (polaroid) {
      var floatTween = gsap.to(polaroid, {
        y: -8,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });
      polaroid.addEventListener('mouseenter', function () {
        floatTween.pause();
        gsap.to(polaroid, { y: -6, rotation: 0, duration: 0.3, ease: 'power2.out' });
      });
      polaroid.addEventListener('mouseleave', function () {
        gsap.to(polaroid, {
          y: 0,
          rotation: -2,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: function () { floatTween.restart(); }
        });
      });
    }
  }

  // ============================================================
  // SINGLE PERSISTENT PIP (ScrollTrigger + Flip Reparenting)
  // ============================================================
  function initPipScrollAndFlip(animateFlip) {
    var guide = document.getElementById('guide');
    var certsSection = document.getElementById('certificates');
    var certHeader = document.getElementById('cert-section-header');
    var pipCtrl = window.__pipController;
    if (!guide || !certsSection || !certHeader || !pipCtrl || typeof ScrollTrigger === 'undefined') return;

    function movePipToCerts() {
      if (pipCtrl.isInsideCerts()) return;
      var state = (animateFlip && typeof Flip !== 'undefined') ? Flip.getState(guide) : null;
      pipCtrl.setInsideCerts(true);
      certHeader.appendChild(guide);
      guide.classList.add('guide--in-certs');
      guide.setAttribute('data-side', 'right');
      pipCtrl.setPose('proud');
      pipCtrl.say('certificates', false);
      if (state) {
        Flip.from(state, {
          duration: 0.65,
          ease: 'power3.inOut',
          absolute: true,
          scale: true
        });
      }
    }

    function movePipToCorner() {
      if (!pipCtrl.isInsideCerts()) return;
      var state = (animateFlip && typeof Flip !== 'undefined') ? Flip.getState(guide) : null;
      pipCtrl.setInsideCerts(false);
      document.body.appendChild(guide);
      guide.classList.remove('guide--in-certs');
      guide.removeAttribute('data-side');
      pipCtrl.setPose('creative');
      if (state) {
        Flip.from(state, {
          duration: 0.65,
          ease: 'power3.inOut',
          absolute: true,
          scale: true
        });
      }
    }

    ScrollTrigger.create({
      trigger: certsSection,
      start: 'top 65%',
      end: 'bottom 30%',
      onEnter: movePipToCerts,
      onEnterBack: movePipToCerts,
      onLeave: movePipToCorner,
      onLeaveBack: movePipToCorner
    });

    // Milestone pose updates as visitor scrolls through achievements
    document.querySelectorAll('#certificates [data-pose]').forEach(function (el) {
      var pose = el.getAttribute('data-pose');
      if (!pose) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        end: 'bottom 40%',
        onEnter: function () { pipCtrl.setPose(pose); },
        onEnterBack: function () { pipCtrl.setPose(pose); }
      });
    });

    // Tour dialogue triggers outside certificates
    ['top', 'about', 'skills', 'projects', 'contact'].forEach(function (id) {
      var sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: function () { pipCtrl.setSection(id); },
        onEnterBack: function () { pipCtrl.setSection(id); }
      });
    });
  }
})();
