
// Fix: Import React to resolve 'Cannot find namespace React' error.
import React from 'https://aistudiocdn.com/react@^19.1.1';

export interface FaqItemType {
  question: string;
  answer: string;
}

export interface ServiceType {
  icon: React.ElementType;
  title: string;
  description: string;
  image: string;
}