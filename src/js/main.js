const copyLinkButton = document.querySelector('[data-copy-url]');
const copyLinkStatus = document.querySelector('.post__share-status');

if (copyLinkButton && copyLinkStatus) {
  copyLinkButton.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API is unavailable.');
      }

      await navigator.clipboard.writeText(copyLinkButton.dataset.copyUrl);
      copyLinkStatus.textContent = 'Link copied to clipboard.';
    } catch (error) {
      console.error('Unable to copy post link.', error);
      copyLinkStatus.textContent = 'Could not copy link. Copy the URL from your browser address bar.';
    }
  });
}