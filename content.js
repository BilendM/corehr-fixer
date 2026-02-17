function getCompanyId() {
  const input = document.querySelector('input[name="p_company"]');
  return input ? input.value : '1';
}

function buildUrl(jobId, companyId) {
  const pathParts = window.location.pathname.split('/');
  const portalName = pathParts.length > 2 ? pathParts[2] : 'uccrecruit';
  const baseUrl =
    window.location.origin +
    '/pls/' +
    portalName +
    '/erq_jobspec_version_4.display_form';

  return `${baseUrl}?p_company=${companyId}&p_internal_external=E&p_display_in_irish=N&p_applicant_no=&p_recruitment_id=${jobId}&p_process_type=&p_form_profile_detail=&p_display_apply_ind=Y&p_refresh_search=Y`;
}

// 3. Copy Helper
function copyToClipboard(text, btnElement) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      const originalText = btnElement.innerText;
      btnElement.innerText = 'Copied!';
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

// Create the control group (Button + Link)
function createControlGroup(jobId, finalUrl) {
  const container = document.createElement('span');
  container.className = 'corehr-controls-container';

  // Copy Button
  const btnCopy = document.createElement('button');
  btnCopy.innerText = 'Copy';
  btnCopy.className = 'corehr-copy-btn';
  btnCopy.title = `Copy link for Job ${jobId}`;

  btnCopy.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    copyToClipboard(finalUrl, btnCopy);
  });

  // Direct Link (Anchor Tag)
  const linkOpen = document.createElement('a');
  linkOpen.innerText = 'Open';
  linkOpen.href = finalUrl;
  linkOpen.className = 'corehr-direct-link';
  linkOpen.target = '_blank';
  linkOpen.title = `Open Job ${jobId} in a new tab`;

  linkOpen.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  container.appendChild(btnCopy);
  container.appendChild(linkOpen);

  return container;
}

const companyId = getCompanyId();
const jobRows = document.querySelectorAll('.erq_searchv4_result_row');

// Search Results Page
if (jobRows.length > 0) {
  jobRows.forEach((row) => {
    let targetLink = row.querySelector('a.erq_searchv4_big_anchor');

    if (!targetLink) {
      targetLink = row.querySelector('a[href^="javascript:viewTheJobSpec"]');
    }

    if (targetLink) {
      const match = targetLink.href.match(/'(\d+)'/);
      if (match && match[1]) {
        const jobId = match[1];
        const finalUrl = buildUrl(jobId, companyId);

        const controls = createControlGroup(jobId, finalUrl);

        if (targetLink.parentNode) {
          targetLink.parentNode.insertBefore(controls, targetLink.nextSibling);
        }
      }
    }
  });
}
// Job Detail Page (Single Job)
else {
  const hiddenIdInput = document.querySelector(
    'input[name="p_recruitment_id"]',
  );

  if (hiddenIdInput && hiddenIdInput.value) {
    const jobId = hiddenIdInput.value;
    const finalUrl = buildUrl(jobId, companyId);

    // Try to find a Header
    const headerTitle = document.querySelector(
      '.erq_searchv4_heading1, .erq_searchv4_heading2, .erq_search_head',
    );

    // Create the controls
    const controls = createControlGroup(jobId, finalUrl);

    if (headerTitle) {
      headerTitle.appendChild(controls);
    } else {
      // Fallback: Fixed position in corner
      controls.className = 'corehr-floating-container';

      const label = document.createElement('span');
      label.innerText = `Job ${jobId}: `;
      label.style.fontWeight = 'bold';
      label.style.marginRight = '5px';
      controls.prepend(label);

      document.body.appendChild(controls);
    }
  }
}
