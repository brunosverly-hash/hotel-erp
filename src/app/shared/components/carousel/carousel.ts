import {
  AfterViewInit,
  Component,
  ContentChild,
  ElementRef,
  Input,
  OnDestroy,
  TemplateRef,
  ViewChild,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

/**
 * Generic, dependency-free carousel. Projects one slide per item using the
 * template marked with #slide, e.g.:
 *
 *   <app-carousel [items]="places()">
 *     <ng-template #slide let-place>
 *       ...markup for one card...
 *     </ng-template>
 *   </app-carousel>
 */
@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel<T> implements AfterViewInit, OnDestroy {
  @Input({ required: true }) items: T[] = [];
  @Input() ariaLabel = 'Destaques';

  @ContentChild('slide') slideTemplate?: TemplateRef<{ $implicit: T; index: number }>;
  @ViewChild('track') trackRef?: ElementRef<HTMLDivElement>;

  readonly activeIndex = signal(0);
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    const track = this.trackRef?.nativeElement;
    if (!track) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) {
          const index = Array.from(track.children).indexOf(visible.target);
          if (index >= 0) this.activeIndex.set(index);
        }
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((child) => this.observer!.observe(child));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  goTo(index: number): void {
    const track = this.trackRef?.nativeElement;
    const slide = track?.children[index] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  }

  next(): void {
    this.goTo(Math.min(this.activeIndex() + 1, this.items.length - 1));
  }

  prev(): void {
    this.goTo(Math.max(this.activeIndex() - 1, 0));
  }
}
