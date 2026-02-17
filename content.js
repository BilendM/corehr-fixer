function getCompanyId() {
  const input = document.querySelector('input[name="p_company"]');
  return input ? input.value : '1';
}

function buildUrl(jobId, companyId) {
  const baseUrl =
    window.location.origin +
    '/pls/' +
    window.location.pathname.split('/')[2] +
    '/erq_jobspec_version_4.display_form';
  return `${baseUrl}?p_company=${companyId}&p_internal_external=E&p_display_in_irish=N&p_applicant_no=&p_recruitment_id=${jobId}&p_process_type=&p_form_profile_detail=&p_display_apply_ind=Y&p_refresh_search=Y`;
}

// Copy text to clipboard
function copyToClipboard(text, btnElement) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const originalText = btnElement.innerText;
      btnElement.innerText = 'Copied! ✓';
      btnElement.style.backgroundColor = '#28a745'; // Green
      setTimeout(() => {
        btnElement.innerText = originalText;
        btnElement.style.backgroundColor = ''; // Reset color
      }, 2000);
    })
    .catch((err) => {
      console.error('Failed to copy: ', err);
    });
}

const companyId = getCompanyId();
const jobRows = document.querySelectorAll('.erq_searchv4_result_row');

if (jobRows.length > 0) {
  jobRows.forEach((row) => {
    // Try to find the Big Anchor (Title) inside this specific row
    let targetLink = row.querySelector('a.erq_searchv4_big_anchor');

    // If no title link exists in this row, look for ANY link calling viewTheJobSpec. This will catch the "More information" link.
    if (!targetLink) {
      targetLink = row.querySelector('a[href^="javascript:viewTheJobSpec"]');
    }
    // If we found either the title OR the fallback link, add the button
    if (targetLink) {
      const match = targetLink.href.match(/'(\d+)'/);
      if (match && match[1]) {
        const jobId = match[1];
        const finalUrl = buildUrl(jobId, companyId);

        const btn = document.createElement('button');
        btn.innerText = 'Copy Link';
        btn.className = 'corehr-copy-btn';
        btn.title = 'Copy shareable link for Job ' + jobId;

        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          copyToClipboard(finalUrl, btn);
        });
        if (targetLink.parentNode) {
          targetLink.parentNode.insertBefore(btn, targetLink.nextSibling);
        }
      }
    }
  });
} else {
  // Job Detail Page (Single Job)
  // We look for the "Reference" text to find the ID
  const hiddenIdInput = document.querySelector(
    'input[name="p_recruitment_id"]',
  );
  if (hiddenIdInput && hiddenIdInput.value) {
    const jobId = hiddenIdInput.value;
    const finalUrl = buildUrl(jobId, companyId);
    // 2. Create the button
    const btn = document.createElement('button');
    btn.innerText = '🔗 Copy Shareable Link';
    // 3. Try to find a Header to place the button next to
    // We look for heading1 OR heading2 OR the generic search head
    const headerTitle = document.querySelector(
      '.erq_searchv4_heading1, .erq_searchv4_heading2, .erq_search_head',
    );

    if (headerTitle) {
      // Place it INLINE next to the title
      btn.className = 'corehr-copy-btn';
      btn.style.marginLeft = '15px';
      btn.style.fontSize = '14px';
      headerTitle.appendChild(btn);
    } else {
      // FALLBACK: If no title tag is found, FLOAT it in the corner
      btn.className = 'corehr-floating-btn'; // Uses the fixed position style from css
      btn.innerText = '🔗 Share Job ' + jobId;
      document.body.appendChild(btn);
    }

    // Add the click logic
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      copyToClipboard(finalUrl, btn);
    });
  }
}
