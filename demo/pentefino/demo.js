const reset = document.querySelector('#reset');
const findings = document.querySelectorAll('#results details');

reset.hidden = false;
reset.addEventListener('click', () => {
  findings.forEach((finding) => { finding.open = false; });
  findings[0].querySelector('summary').focus();
});
