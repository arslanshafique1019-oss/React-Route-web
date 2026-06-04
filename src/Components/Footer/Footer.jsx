import React from 'react'
import Logo from '../../Images/Logo.png'

function Footer() {
  return (
    <div>
      <footer class="dark:bg-gray-800 text-white rounded-base">
        <div class="w-full max-w-7xl mx-auto p-4 md:py-8">
          <div class="sm:flex sm:items-center sm:justify-between">
            <a class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
              <img src={Logo} class="h-7" alt="Flowbite Logo" />
              <span class="text-heading self-center text-2xl font-semibold whitespace-nowrap">BMW</span>
            </a>
            <ul class="flex flex-wrap items-center mb-6 text-sm font-medium text-body sm:mb-0">
              <li>
                <a href="#" class="hover:underline me-4 md:me-6">About</a>
              </li>
              <li>
                <a href="#" class="hover:underline me-4 md:me-6">Privacy Policy</a>
              </li>
              <li>
                <a href="#" class="hover:underline me-4 md:me-6">Licensing</a>
              </li>
              <li>
                <a href="#" class="hover:underline">Contact</a>
              </li>
            </ul>
          </div>
          <hr class="my-6 border-default sm:mx-auto lg:my-8" />
          <span class="block text-sm text-body sm:text-center">© 2026 <a href="https://www.bmw.com/en/index.html" class="hover:underline">BMW AG™</a>. All Rights Reserved.</span>
        </div>
      </footer>


    </div>
  )
}

export default Footer