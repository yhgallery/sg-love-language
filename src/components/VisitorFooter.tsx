import React from 'react';
import { MapPin, Clock, Ticket } from 'lucide-react';
import { GALLERY_INFO } from '../data/quizData';

export const VisitorFooter: React.FC = () => {
  return (
    <footer className="mt-12 border-t border-[#D6CBB7] pt-8 pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#3F382F]">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#B84A39] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#231F1A]">Location</p>
              <p className="text-[#5C5347] mt-0.5 leading-relaxed">{GALLERY_INFO.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#1F5E5B] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#231F1A]">Opening Hours</p>
              <p className="text-[#5C5347] mt-0.5 leading-relaxed">{GALLERY_INFO.hours}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Ticket className="w-4 h-4 text-[#C87D32] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#231F1A]">Admission</p>
              <p className="text-[#5C5347] mt-0.5 leading-relaxed">{GALLERY_INFO.admission}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#E4DAC7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5C5347]">
          <p>Singapore City Gallery · Urban Redevelopment Authority (URA)</p>
          <a
            href={GALLERY_INFO.campaignUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[#C87D32]/60 underline-offset-4 hover:text-[#231F1A] transition-colors"
          >
            {GALLERY_INFO.campaignUrlDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
};
