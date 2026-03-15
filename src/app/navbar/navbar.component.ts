import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';

type UserType = 'guest' | 'login' | 'adminlogin';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  usertype: UserType = 'guest';
  mobileMenuOpen = false;
  loginDropdownOpen = false;
  private destroy$ = new Subject<void>();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.checkUserType();
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.checkUserType();
        this.mobileMenuOpen = false; // Close menu on navigation
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private checkUserType(): void {
    const customerEmail = localStorage.getItem('semailid');
    if (customerEmail) {
      this.usertype = 'login';
    } else {
      const adminEmail = localStorage.getItem('aemailid');
      this.usertype = adminEmail ? 'adminlogin' : 'guest';
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleLoginDropdown(): void {
    this.loginDropdownOpen = !this.loginDropdownOpen;
  }

  closeLoginDropdown(): void {
    this.loginDropdownOpen = false;
  }

  toggleWishlist(): void {
    // Store current page for navigation back
    sessionStorage.setItem('previousPage', window.location.pathname);
  }

  slogout(): void {
    localStorage.removeItem('semailid');
    this.router.navigate(['/log']);
  }

  alogout(): void {
    localStorage.removeItem('aemailid');
    this.router.navigate(['/Adlogin']);
  }
}
