export const BrandLogoLeft = () => {
  return (
    <a href="/" aria-label="Home" className="ml-2 flex items-center">
      <img 
        src="/logo.png"
        alt="AdaFlow"
        className="h-10 w-auto object-contain brightness-0 invert-0 dark:invert" 
        onError={(e) => {
          const isFooter = e.currentTarget.closest('footer');
          e.currentTarget.style.display = 'none';
          e.currentTarget.parentElement!.innerHTML = isFooter 
            ? '<span class="text-2xl font-bold text-white">AdaFlow</span>'
            : '<span class="text-2xl font-bold text-secondary">AdaFlow</span>';
        }}
      />
    </a>
  )
}