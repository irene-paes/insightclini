
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    q.parentElement.classList.toggle('open')
  })
})
// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    e.preventDefault()
    const id=a.getAttribute('href')
    const el=document.querySelector(id)
    if(el) el.scrollIntoView({behavior:'smooth'})
  })
})
