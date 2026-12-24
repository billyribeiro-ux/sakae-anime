export interface LottieAnimationData {
	v: string;
	fr: number;
	ip: number;
	op: number;
	w: number;
	h: number;
	nm: string;
	ddd: number;
	assets: unknown[];
	layers: unknown[];
}

export function createCeramicLottieData(): LottieAnimationData {
	return {
		v: '5.12.2',
		fr: 60,
		ip: 0,
		op: 180,
		w: 520,
		h: 420,
		nm: 'KyotoChawanKintsugi',
		ddd: 0,
		assets: [],
		layers: [
			// Layer 1: Golden Kintsugi Lacquer Seam (Trim Path reveal across bowl)
			{
				ddd: 0,
				ind: 1,
				ty: 4,
				nm: 'KintsugiSeam',
				sr: 1,
				ks: {
					o: { a: 0, k: 100 },
					r: { a: 0, k: 0 },
					p: { a: 0, k: [260, 232, 0] },
					a: { a: 0, k: [0, 0, 0] },
					s: { a: 0, k: [100, 100, 100] }
				},
				ao: 0,
				shapes: [
					{
						ty: 'gr',
						nm: 'GoldCrack',
						it: [
							{
								ty: 'sh',
								nm: 'SeamPath',
								ks: {
									a: 0,
									k: {
										i: [
											[0, 0],
											[-8, -6],
											[10, -8],
											[-6, -10],
											[0, 0]
										],
										o: [
											[4, 12],
											[8, 6],
											[-10, 8],
											[6, 10],
											[0, 0]
										],
										v: [
											[-26, -54],
											[-8, -14],
											[-20, 18],
											[12, 42],
											[6, 74]
										],
										c: false
									}
								}
							},
							{
								ty: 'sh',
								nm: 'BranchPath',
								ks: {
									a: 0,
									k: {
										i: [
											[0, 0],
											[-6, -4],
											[0, 0]
										],
										o: [
											[10, -4],
											[6, 4],
											[0, 0]
										],
										v: [
											[-8, -14],
											[26, -24],
											[58, -12]
										],
										c: false
									}
								}
							},
							{
								ty: 'tm',
								nm: 'KintsugiTrim',
								s: { a: 0, k: 0 },
								e: {
									a: 1,
									k: [
										{ t: 0, s: [12], i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] } },
										{ t: 70, s: [45], i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] } },
										{ t: 135, s: [100], i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] } },
										{ t: 179, s: [100] }
									]
								},
								o: { a: 0, k: 0 },
								m: 1
							},
							{
								ty: 'st',
								nm: 'UrushiGold',
								c: { a: 0, k: [0.804, 0.62, 0.294, 1] },
								o: { a: 0, k: 100 },
								w: { a: 0, k: 4.2 },
								lc: 2,
								lj: 2
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					}
				],
				ip: 0,
				op: 180,
				st: 0
			},
			// Layer 2: Chawan Ceramic Vessel Silhouette & Rim
			{
				ddd: 0,
				ind: 2,
				ty: 4,
				nm: 'ChawanVessel',
				sr: 1,
				ks: {
					o: { a: 0, k: 100 },
					r: { a: 0, k: 0 },
					p: {
						a: 1,
						k: [
							{ t: 0, s: [260, 232, 0], i: { x: 0.45, y: 1 }, o: { x: 0.55, y: 0 } },
							{ t: 90, s: [260, 224, 0], i: { x: 0.45, y: 1 }, o: { x: 0.55, y: 0 } },
							{ t: 180, s: [260, 232, 0] }
						]
					},
					a: { a: 0, k: [0, 0, 0] },
					s: { a: 0, k: [100, 100, 100] }
				},
				ao: 0,
				shapes: [
					{
						ty: 'gr',
						nm: 'VesselBody',
						it: [
							{
								ty: 'sh',
								nm: 'BowlPath',
								ks: {
									a: 0,
									k: {
										i: [
											[0, 0],
											[0, -48],
											[18, 0],
											[0, 0],
											[-18, 0],
											[0, 48]
										],
										o: [
											[0, 48],
											[0, 48],
											[0, 0],
											[0, 0],
											[0, 0],
											[0, -48]
										],
										v: [
											[-112, -56],
											[112, -56],
											[68, 66],
											[46, 84],
											[-46, 84],
											[-68, 66]
										],
										c: true
									}
								}
							},
							{
								ty: 'fl',
								nm: 'StonewareFill',
								c: { a: 0, k: [0.196, 0.184, 0.173, 1] },
								o: { a: 0, k: 100 },
								r: 1
							},
							{
								ty: 'st',
								nm: 'RimOutline',
								c: { a: 0, k: [0.125, 0.118, 0.11, 1] },
								o: { a: 0, k: 100 },
								w: { a: 0, k: 2.5 },
								lc: 2,
								lj: 2
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					},
					{
						ty: 'gr',
						nm: 'VesselOpening',
						it: [
							{
								ty: 'el',
								nm: 'MouthEllipse',
								p: { a: 0, k: [0, -56] },
								s: { a: 0, k: [224, 34] }
							},
							{
								ty: 'fl',
								nm: 'InteriorClay',
								c: { a: 0, k: [0.278, 0.258, 0.235, 1] },
								o: { a: 0, k: 100 },
								r: 1
							},
							{
								ty: 'st',
								nm: 'MouthLip',
								c: { a: 0, k: [0.804, 0.62, 0.294, 1] },
								o: { a: 0, k: 85 },
								w: { a: 0, k: 2 }
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					}
				],
				ip: 0,
				op: 180,
				st: 0
			},
			// Layer 3: Rising Kiln Steam / Glaze Wisps (Trim Path)
			{
				ddd: 0,
				ind: 3,
				ty: 4,
				nm: 'KilnSteam',
				sr: 1,
				ks: {
					o: { a: 0, k: 72 },
					r: { a: 0, k: 0 },
					p: { a: 0, k: [260, 120, 0] },
					a: { a: 0, k: [0, 0, 0] },
					s: { a: 0, k: [100, 100, 100] }
				},
				ao: 0,
				shapes: [
					{
						ty: 'gr',
						nm: 'SteamWisps',
						it: [
							{
								ty: 'sh',
								nm: 'WispLeft',
								ks: {
									a: 0,
									k: {
										i: [
											[0, 0],
											[-16, 12],
											[16, 12],
											[0, 0]
										],
										o: [
											[14, -14],
											[16, -12],
											[-14, -14],
											[0, 0]
										],
										v: [
											[-38, 44],
											[-46, 6],
											[-28, -32],
											[-40, -68]
										],
										c: false
									}
								}
							},
							{
								ty: 'sh',
								nm: 'WispRight',
								ks: {
									a: 0,
									k: {
										i: [
											[0, 0],
											[16, 12],
											[-16, 12],
											[0, 0]
										],
										o: [
											[-14, -14],
											[-16, -12],
											[14, -14],
											[0, 0]
										],
										v: [
											[32, 46],
											[42, 8],
											[24, -30],
											[36, -66]
										],
										c: false
									}
								}
							},
							{
								ty: 'tm',
								nm: 'SteamTrim',
								s: {
									a: 1,
									k: [
										{ t: 0, s: [0], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
										{ t: 180, s: [60] }
									]
								},
								e: {
									a: 1,
									k: [
										{ t: 0, s: [42], i: { x: [0.4], y: [1] }, o: { x: [0.6], y: [0] } },
										{ t: 180, s: [100] }
									]
								},
								o: { a: 0, k: 0 },
								m: 1
							},
							{
								ty: 'st',
								nm: 'AshStroke',
								c: { a: 0, k: [0.44, 0.41, 0.37, 1] },
								o: { a: 0, k: 80 },
								w: { a: 0, k: 2.2 },
								lc: 2,
								lj: 2
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					}
				],
				ip: 0,
				op: 180,
				st: 0
			},
			// Layer 4: Rotating Calligraphic Enso Circle Behind Vessel
			{
				ddd: 0,
				ind: 4,
				ty: 4,
				nm: 'EnsoHalo',
				sr: 1,
				ks: {
					o: { a: 0, k: 100 },
					r: {
						a: 1,
						k: [
							{ t: 0, s: [0], i: { x: [0.5], y: [0.5] }, o: { x: [0.5], y: [0.5] } },
							{ t: 180, s: [360] }
						]
					},
					p: { a: 0, k: [260, 210, 0] },
					a: { a: 0, k: [0, 0, 0] },
					s: { a: 0, k: [100, 100, 100] }
				},
				ao: 0,
				shapes: [
					{
						ty: 'gr',
						nm: 'EnsoRing',
						it: [
							{
								ty: 'el',
								nm: 'Circle',
								p: { a: 0, k: [0, 0] },
								s: { a: 0, k: [316, 316] }
							},
							{
								ty: 'tm',
								nm: 'EnsoGap',
								s: { a: 0, k: 4 },
								e: { a: 0, k: 84 },
								o: { a: 0, k: 0 },
								m: 1
							},
							{
								ty: 'st',
								nm: 'SumiRing',
								c: { a: 0, k: [0.22, 0.2, 0.18, 1] },
								o: { a: 0, k: 24 },
								w: { a: 0, k: 7 },
								lc: 2
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					}
				],
				ip: 0,
				op: 180,
				st: 0
			},
			// Layer 5: Potter's Wheel Pedestal & Shadow Plinth
			{
				ddd: 0,
				ind: 5,
				ty: 4,
				nm: 'WheelPlinth',
				sr: 1,
				ks: {
					o: { a: 0, k: 100 },
					r: { a: 0, k: 0 },
					p: { a: 0, k: [260, 336, 0] },
					a: { a: 0, k: [0, 0, 0] },
					s: {
						a: 1,
						k: [
							{ t: 0, s: [100, 100, 100], i: { x: 0.45, y: 1 }, o: { x: 0.55, y: 0 } },
							{ t: 90, s: [92, 92, 100], i: { x: 0.45, y: 1 }, o: { x: 0.55, y: 0 } },
							{ t: 180, s: [100, 100, 100] }
						]
					}
				},
				ao: 0,
				shapes: [
					{
						ty: 'gr',
						nm: 'PlinthDisc',
						it: [
							{
								ty: 'el',
								nm: 'BaseDisc',
								p: { a: 0, k: [0, 0] },
								s: { a: 0, k: [220, 28] }
							},
							{
								ty: 'fl',
								nm: 'ShadowFill',
								c: { a: 0, k: [0.22, 0.2, 0.18, 1] },
								o: { a: 0, k: 16 },
								r: 1
							},
							{
								ty: 'st',
								nm: 'WheelRim',
								c: { a: 0, k: [0.58, 0.53, 0.45, 1] },
								o: { a: 0, k: 50 },
								w: { a: 0, k: 1.5 }
							},
							{
								ty: 'tr',
								p: { a: 0, k: [0, 0] },
								a: { a: 0, k: [0, 0] },
								s: { a: 0, k: [100, 100] },
								r: { a: 0, k: 0 },
								o: { a: 0, k: 100 }
							}
						]
					}
				],
				ip: 0,
				op: 180,
				st: 0
			}
		]
	};
}
