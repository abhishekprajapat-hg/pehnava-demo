/* Pehnava motion layer: scroll reveals, header behaviour, menu, bag and gallery feedback.
   Plain script, loaded after the React bundle. Safe to remove: the site works without it. */
(() => {
  const doc = document.documentElement
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  doc.classList.add('js-motion')

  /* Scroll reveal */
  const REVEAL = [
    '.page > h1', '.crumb', '.section-heading', '.product-tile', '.categories > a',
    '.campaign-looks > *', '.collection-masthead', '.category-nav', '.filter-bar',
    '.gallery', '.product-info > :not(form)', '.bag-item', '.summary', '.checkout-fields',
    '.order-history', '.editorial > *', '.help-layout > *', '.footer > *', '.empty',
    '.order-screen > *', '.search-form', '.search-edits'
  ].join(',')
  const io = !reduce && 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 })
    : null

  function settle(img) {
    if (img.dataset.fade) return
    img.dataset.fade = '1'
    const done = () => img.classList.add('is-loaded')
    if (img.complete && img.naturalWidth) done()
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }) }
  }

  function scan() {
    document.querySelectorAll(REVEAL).forEach(el => {
      if (el.dataset.reveal) return
      el.dataset.reveal = '1'
      const siblings = [...el.parentElement.children].filter(child => child.matches(REVEAL))
      el.style.setProperty('--d', Math.min(siblings.indexOf(el), 6) * 80 + 'ms')
      el.classList.add('reveal')
      if (io) io.observe(el)
      else el.classList.add('is-in')
    })
    document.querySelectorAll('.tile-image img, .categories img, .product-photo, .editorial img').forEach(settle)
    doc.classList.toggle('menu-open', !!document.querySelector('.main-nav.is-open'))
  }

  /* Bag count bump and product photo cross-fade */
  function onMutations(records) {
    for (const record of records) {
      const target = record.target.nodeType === 3 ? record.target.parentElement : record.target
      if (!target || (record.type === 'attributes' && record.attributeName === 'class')) continue
      const badge = record.type === 'characterData' && target.closest('.tools small')
      if (badge) replay(badge, 'bump')
      if (record.type === 'childList') record.addedNodes.forEach(node => {
        if (node.nodeType === 1 && node.matches('.tools small')) replay(node, 'bump')
      })
      if (record.type === 'attributes' && record.attributeName === 'src' && target.matches('.product-photo')) replay(target, 'photo-swap')
    }
    scan()
  }
  function replay(el, name) {
    el.classList.remove(name)
    void el.offsetWidth
    el.classList.add(name)
    el.addEventListener('animationend', () => el.classList.remove(name), { once: true })
  }

  /* Header: shadow once scrolled, hides on scroll down, returns on scroll up */
  let last = scrollY
  addEventListener('scroll', () => {
    const y = scrollY
    doc.classList.toggle('is-scrolled', y > 8)
    if (!doc.classList.contains('menu-open')) doc.classList.toggle('header-hidden', y > last + 2 && y > 160)
    if (y < last - 2) doc.classList.remove('header-hidden')
    last = y
  }, { passive: true })

  /* Close the mobile menu when tapping the dimmed page */
  document.addEventListener('click', event => {
    const nav = document.querySelector('.main-nav.is-open')
    if (!nav || nav.contains(event.target) || event.target.closest('.menu-toggle')) return
    document.querySelector('.menu-toggle')?.click()
  })

  /* Add to bag: shake sizes when none is chosen, pulse the button when added */
  document.addEventListener('submit', event => {
    const sizes = event.target.querySelector('.sizes')
    if (!sizes) return
    const button = event.target.querySelector('.button')
    if (!sizes.querySelector('input:checked')) {
      replay(sizes, 'shake')
      sizes.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
    } else if (button) replay(button, 'added')
  }, true)

  new MutationObserver(onMutations).observe(document.getElementById('root') || document.body, {
    childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'src']
  })
  scan()
})()
