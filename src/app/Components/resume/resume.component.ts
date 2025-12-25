import { Component, ViewChild, ElementRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';



@Component({
  selector: 'app-resume',
  imports: [RouterLink],
  templateUrl: './resume.component.html',
  styleUrl: './resume.component.css',
})

export class ResumeComponent { 

  readonly cvPreviewUrl =
    'https://drive.google.com/file/d/1HXX9X4zjcE7_XCmBAISSsu5vCBrGU1H1/preview';

  isPreviewOpen = false;

  constructor(public router: Router) {}

    private driveViewUrl = 'https://drive.google.com/file/d/1bLY-Od3B_KsE8B0h5d8kbJfQkFRk7_dq/view?usp=drive_link';
    cvDownloadUrl = './Angular Darwish.pdf';


    // For preview/view (if needed elsewhere)
    cvViewUrl = 'https://drive.google.com/file/d/1bLY-Od3B_KsE8B0h5d8kbJfQkFRk7_dq/preview';



  downloadCv(): void {
    const link = document.createElement('a');
    link.href = this.cvDownloadUrl;
    link.download = 'Ahmed-Darwish-Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Alternative method if the file is hosted externally (cross-origin)
  downloadCvFetch(): void {
    fetch(this.cvViewUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Ahmed-Darwish-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        
        // Clean up
        setTimeout(() => {
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
        }, 100);
      })
      .catch(error => {
        console.error('Download failed:', error);
        // Fallback: open in new tab
        window.open(this.cvViewUrl, '_blank');
      });
  }

  // 2) Open preview modal
  openPreviewModal(): void {
    this.isPreviewOpen = true;
  }

  closePreviewModal(): void {
    this.isPreviewOpen = false;
  }

  // 3) Print only the CV (not the whole page)
  printCv(): void {
    const win = window.open(this.cvPreviewUrl, '_blank', 'noopener,noreferrer');
    if (!win) return;

    const check = setInterval(() => {
      try {
        if (win.document.readyState === 'complete') {
          clearInterval(check);
          win.focus();
          win.print();
        }
      } catch {
        clearInterval(check);
        win.focus();
        win.print();
      }
    }, 800);
  }


  scrollToContact(): void {
    document.getElementById('contact')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
}
