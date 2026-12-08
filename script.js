const menu=document.querySelector('.menu');
const links=document.querySelector('.links');
menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();

// Add the deployed Google Apps Script Web App URL here after setup.
const ENQUIRY_ENDPOINT = 'PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

const form=document.getElementById('contactForm');
const formNote=document.getElementById('formNote');
let enquiryPending=false;

function showFormMessage(message, success=false){
  formNote.textContent=message;
  formNote.classList.toggle('success',success);
  formNote.classList.toggle('error',!success);
}

window.addEventListener('message',event=>{
  const frame=document.getElementById('imaxEnquiryFrame');
  if(!frame || event.source!==frame.contentWindow || event.data?.type!=='imax-enquiry-result') return;
  enquiryPending=false;
  const submitButton=form?.querySelector('button[type="submit"]');
  if(submitButton){submitButton.disabled=false;submitButton.textContent='Send enquiry ↗'}
  if(event.data.status==='success'){
    form.reset();
    showFormMessage("Thank you! Your enquiry has been received. We'll get back to you as soon as possible.",true);
  }else{
    showFormMessage("We couldn't send your enquiry just now. Please try again or contact us directly on WhatsApp.",false);
  }
});

form?.addEventListener('submit',event=>{
  event.preventDefault();
  if(enquiryPending) return;
  if(!ENQUIRY_ENDPOINT.startsWith('https://script.google.com/macros/s/')){
    showFormMessage('The enquiry form is being set up. Please contact us on WhatsApp for now.',false);
    return;
  }
  enquiryPending=true;
  const submitButton=form.querySelector('button[type="submit"]');
  submitButton.disabled=true;
  submitButton.textContent='Sending…';
  showFormMessage('Sending your enquiry…');

  let frame=document.getElementById('imaxEnquiryFrame');
  if(!frame){
    frame=document.createElement('iframe');
    frame.name='imaxEnquiryFrame';
    frame.id='imaxEnquiryFrame';
    frame.hidden=true;
    document.body.appendChild(frame);
  }
  const outgoing=document.createElement('form');
  outgoing.method='POST';
  outgoing.action=ENQUIRY_ENDPOINT;
  outgoing.target=frame.name;
  outgoing.hidden=true;
  const values=new FormData(form);
  for(const [name,value] of values.entries()){
    const input=document.createElement('input');
    input.type='hidden';input.name=name;input.value=String(value);
    outgoing.appendChild(input);
  }
  document.body.appendChild(outgoing);
  outgoing.submit();
  outgoing.remove();

  window.setTimeout(()=>{
    if(enquiryPending){
      enquiryPending=false;
      submitButton.disabled=false;
      submitButton.textContent='Send enquiry ↗';
      showFormMessage("We couldn't confirm delivery. Please try again or contact us directly on WhatsApp.",false);
    }
  },20000);
});