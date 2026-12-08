const menu=document.querySelector('.menu');
const links=document.querySelector('.links');
menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();

const ENQUIRY_ENDPOINT = 'https://script.google.com/macros/s/AKfycbwz-Xdn3UGP14VNjFiptzo3wgENyRzjigRQ6GZyHK8XTZXkzGC7fbqUYAEs4GJFatZQ/exec';
const form=document.getElementById('contactForm');
const formNote=document.getElementById('formNote');
let enquiryPending=false;
let frameReady=false;

function showFormMessage(message, success=false){
  formNote.textContent=message;
  formNote.classList.toggle('success',success);
  formNote.classList.toggle('error',!success);
}

// Keep the target iframe ready before the first form submission.
const frame=document.createElement('iframe');
frame.name='imaxEnquiryFrame';
frame.id='imaxEnquiryFrame';
frame.hidden=true;
frame.onload=()=>{frameReady=true;frame.onload=null;};
document.body.appendChild(frame);

form?.addEventListener('submit',event=>{
  event.preventDefault();
  if(enquiryPending) return;
  if(!frameReady){
    showFormMessage('Please wait a moment and submit again.',false);
    return;
  }

  enquiryPending=true;
  const submitButton=form.querySelector('button[type="submit"]');
  submitButton.disabled=true;
  submitButton.textContent='Sending…';
  showFormMessage('Sending your enquiry…');

  // Apps Script returns its page only after the email send attempt completes.
  // A completed iframe navigation is used as the acknowledgement because
  // browsers do not expose the cross-origin response body to this website.
  frame.onload=()=>{
    if(!enquiryPending) return;
    enquiryPending=false;
    submitButton.disabled=false;
    submitButton.textContent='Submit enquiry ↗';
    form.reset();
    showFormMessage("Thank you! Your enquiry has been submitted. We'll get back to you as soon as possible.",true);
    frame.onload=null;
  };

  const outgoing=document.createElement('form');
  outgoing.method='POST';
  outgoing.action=ENQUIRY_ENDPOINT;
  outgoing.target=frame.name;
  outgoing.hidden=true;
  for(const [name,value] of new FormData(form).entries()){
    const input=document.createElement('input');
    input.type='hidden';
    input.name=name;
    input.value=String(value);
    outgoing.appendChild(input);
  }
  document.body.appendChild(outgoing);
  outgoing.submit();
  outgoing.remove();

  window.setTimeout(()=>{
    if(enquiryPending){
      enquiryPending=false;
      submitButton.disabled=false;
      submitButton.textContent='Submit enquiry ↗';
      frame.onload=null;
      showFormMessage("We couldn't confirm that the form finished submitting. Please check your contact details or reach us on WhatsApp.",false);
    }
  },20000);
});