export const demoDecks = [
  {
    id: 'demo-cells', title: 'Inside the cell', unit: 'Unit 2 · Cell structure & function', ownerId: 'demo', revision: 1,
    cards: [
      { front: 'Cell membrane', back: 'A selectively permeable phospholipid bilayer that regulates movement of substances into and out of the cell.' },
      { front: 'Ribosome', back: 'A structure made of rRNA and proteins that synthesizes proteins by translating mRNA.' },
      { front: 'Mitochondrion', back: 'An organelle where most ATP from aerobic cellular respiration is produced in eukaryotic cells.' },
      { front: 'Osmosis', back: 'The net movement of water across a selectively permeable membrane from higher water potential to lower water potential.' },
      { front: 'Golgi apparatus', back: 'An organelle that modifies, sorts, and packages proteins and lipids for transport.' },
      { front: 'Active transport', back: 'Movement of substances against their concentration or electrochemical gradient using energy.' },
    ],
  },
  {
    id: 'demo-energy', title: 'Energy in motion', unit: 'Unit 3 · Cellular energetics', ownerId: 'demo', revision: 1,
    cards: [
      { front: 'ATP', back: 'A molecule that couples energy-releasing reactions to energy-requiring cellular processes through phosphate transfer.' },
      { front: 'Enzyme', back: 'A biological catalyst that speeds a reaction by lowering its activation energy without being consumed.' },
      { front: 'Glycolysis', back: 'A pathway in the cytosol that splits glucose into two pyruvate molecules, producing a net two ATP and two NADH per glucose.' },
      { front: 'Chemiosmosis', back: 'The movement of ions down their electrochemical gradient across a membrane, which can power ATP synthesis through ATP synthase.' },
    ],
  },
].map((deck) => ({ ...deck, cardCount: deck.cards.length }));
