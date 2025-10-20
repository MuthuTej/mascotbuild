import Link from 'next/link'
import Themes from '@/components/Themes'
import LetterGlitch from '@/animations/LetterGlitchBg'
import Timmer from '@/components/Timmer'
import Timeline from '@/components/Timeline'
import GradientBlinds from '@/animations/GradientBg'
import DecryptedText from '@/animations/DecryptText'

export default function Home() {

	return (
		<div>
			<div className="relative h-[94vh] overflow-hidden bg-[#0a0a0a]">
				{/* background animation */}
				{/* <LetterGlitch
					glitchSpeed={50}
					centerVignette={true}
					outerVignette={true}
					smooth={true}
				/> */}

				<GradientBlinds
					gradientColors={['#FF9FFC', '#5227FF']}
					angle={35}
					noise={0.3}
					blindCount={100}
					blindMinWidth={50}
					spotlightRadius={0.6}
					spotlightSoftness={1}
					spotlightOpacity={1}
					mouseDampening={0.15}
					distortAmount={4}
					shineDirection="left"
					mixBlendMode="lighten"
				/>

				{/* Fixed centered spotlight box */}
				<div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
					<div className="pointer-events-auto w-[90vw] max-w-md p-6 rounded-2xl bg-black/70 bg-gradient-to-br border border-white/10 shadow-xl text-center text-white">
						<DecryptedText
							text="Asymmetric Hackathon"
							animateOn="both"
							revealDirection="center"
							className="text-3xl font-bold"
							encryptSize="text-3xl"
						/>
						<p className="mt-3 text-sm text-muted-foreground mb-4">Join us for a weekend of creative builds.</p>
						<Timmer />
						<div className='mt-7'>
							Registration opens on November 1st, 2025
						</div>
						<div className="flex justify-evenly gap-3 mt-5">
							<Link href="/routes/home" className="px-4 py-2 bg-foreground text-background rounded-md">Get started</Link>
							<Link href="/about" className="px-4 py-2 border rounded-md">Learn more</Link>
						</div>
					</div>
				</div>
			</div>
			{/* Themes */}
			<div className='flex items-center justify-center mt-30'>
				<Themes />
			</div>
			<Timeline />
		</div>
	)
}