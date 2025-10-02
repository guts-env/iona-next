export default function Header() {
  return (
    <header className='sticky top-0 z-50 w-full border-b bg-white'>
      <div className='mx-auto px-4 flex justify-between items-center'>
        <div className='flex h-16 items-center gap-4'>
          <div className='flex items-center gap-2 mr-8'>
            <span className='text-2xl font-bold'>ShopStick</span>
          </div>
        </div>
      </div>
    </header>
  );
}
