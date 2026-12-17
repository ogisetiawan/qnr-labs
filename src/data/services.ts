export interface Service {
  id: string;
  title: string;
  text: string;
  description: string;
  example: string;
  question: string;
}

export const services: Service[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    text: 'Websites and web applications',
    description:
      'A website helps people find information. A web application lets them act on it. Plan the pages around what visitors need to know and do in one visit.',
    example:
      'A workshop calendar where visitors can compare dates, check what to bring, and request a place in a class.',
    question: 'What should a first-time visitor be able to do without asking for help?',
  },
  {
    id: 'digital-product-development',
    title: 'Digital Product Development',
    text: 'Turning ideas into usable products',
    description:
      'If you have a product idea but aren’t sure what to build first, pick one task people do often. A small working version lets them try it before you invest in more features.',
    example:
      'A study tool that turns notes into practice questions. Learners can test the questions before you decide whether to add progress charts.',
    question: 'Who would come back to use the product, and what would bring them back?',
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    text: 'Software tailored to specific needs',
    description:
      'When off-the-shelf tools don’t fit the way you work, custom software can follow your rules for who handles each step and what the next person needs to know.',
    example:
      'A repair log that lets a mechanic mark a bike as ready so the person at the counter knows when to call the owner.',
    question: 'Where does information get lost between one person and the next?',
  },
  {
    id: 'technical-solutions',
    title: 'Technical Solutions',
    text: 'Practical solutions to digital challenges',
    description:
      'If your current tools work well apart from one tedious step, you may be able to keep them. Look at where you have to copy, reformat, or check the same information by hand.',
    example:
      'A file converter that puts order exports into the format an existing reporting tool expects, saving someone from rearranging columns each week.',
    question: 'Can you show one example of what goes in and what should come out?',
  },
];
