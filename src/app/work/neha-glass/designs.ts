/* Design counts shown on nehaglass.com on 1 January 2027. They add up to the 414 product pages in its sitemap.
   Corporate Gifting (68) is left out: all of its designs are in the other groups too. */
export const GROUPS = [
  { name: 'Glassware', count: 136, icon: 'tumbler' },
  { name: 'Tea cup sets', count: 81, icon: 'cup' },
  { name: 'Bowl sets', count: 49, icon: 'bowl' },
  { name: 'Glass bottles', count: 44, icon: 'bottle' },
  { name: 'Jar sets', count: 30, icon: 'jar' },
  { name: 'Gift sets', count: 28, icon: 'box' },
  { name: 'Pudding sets', count: 24, icon: 'pudding' },
  { name: 'Ceramic vases', count: 11, icon: 'vase' },
  { name: 'Lemon sets', count: 6, icon: 'jug' },
  { name: 'Glass sippers', count: 5, icon: 'sipper' },
]

export const TOTAL = GROUPS.reduce((sum, group) => sum + group.count, 0)
