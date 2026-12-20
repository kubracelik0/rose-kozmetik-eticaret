// Tarot kartının ve içindeki çizimlerin ortak parçaları: pırıltı yolu ve bir şekli çember boyunca çoğaltma

export const STAR = 'M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12 7.4-1.4 11.1-5.6 12-12z'
export const around = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{draw}</g>)
