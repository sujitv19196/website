<script>
	import BlurFade from "$lib/components/magic/BlurFade.svelte";
	import HackathonCard from "$lib/components/portfolio/HackathonCard.svelte";
	import ProjectCard from "$lib/components/portfolio/ProjectCard.svelte";
	import ResumeCard from "$lib/components/portfolio/ResumeCard.svelte";
	import * as Avatar from "$lib/components/ui/avatar";
	import Badge from "$lib/components/ui/badge/badge.svelte";
	import { DATA } from "$lib/data/resume";
    import { Divide, ChevronDown, ChevronUp } from "lucide-svelte";
	import { marked } from "marked";
	import { slide } from 'svelte/transition';
	import { quartOut } from 'svelte/easing';
	let BLUR_FADE_DELAY = 0.04;
	let showAllPublications = false;
</script>

<svelte:head>
	<title>{DATA.name}</title>
	<meta name="description" content={DATA.description} />
	<meta property="og:title" content={DATA.name} />
	<meta property="og:description" content={DATA.description} />
	<meta property="og:url" content={DATA.url} />
	<meta property="og:site_name" content={DATA.name} />
	<meta property="og:image" content={DATA.img} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:type" content="website" />
	<meta name="robots" content="index, follow" />
	<meta
		name="googlebot"
		content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"
	/>
	<meta name="twitter:title" content={DATA.name} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content={DATA.img} />
	<meta name="twitter:description" content={DATA.description} />

</svelte:head>
<main class="flex min-h-[100dvh] flex-col space-y-10">
	<section id="hero">
		<div class="mx-auto w-full max-w-2xl space-y-8">
			<div class="flex justify-between gap-2">
				<div class="flex flex-1 flex-col space-y-1.5">
					<BlurFade
						delay={BLUR_FADE_DELAY}
						class="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
						yOffset={8}>Hi, I'm Sujit 👋</BlurFade
					>
					<BlurFade
						class="max-w-[600px] md:text-xl"
						delay={BLUR_FADE_DELAY}>{DATA.description}.</BlurFade
					>
				</div>
			</div>
		</div>
	</section>
	<!-- <section id="about">
		<BlurFade delay={BLUR_FADE_DELAY}>
			<h2 class="text-2xl font-bold">About</h2>
		</BlurFade>
		<BlurFade delay={BLUR_FADE_DELAY * 1.4}>
			<div
				class="prose max-w-full text-pretty font-sans text-base text-muted-foreground dark:prose-invert"
			>
				{@html marked(DATA.summary)}
			</div>
		</BlurFade>
	</section> -->

	<section id="projects">
		<div class="w-full space-y-12 py-6">
			<BlurFade delay={BLUR_FADE_DELAY}>
				<div
					class="flex flex-col items-center justify-center space-y-4 text-center"
				>
					<div class="space-y-2">
						<div
							class="inline-block rounded-lg bg-foreground px-3 py-1 text-sm text-background"
						>
							My Projects
						</div>
						<h2
							class="text-3xl font-bold tracking-tighter sm:text-5xl"
						>
							Check out my cool projects!
						</h2>
						<p
							class="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
						>
							I&apos;ve worked on a variety of side projects, from
							websites to distributed protocols, to accessibility
							tools. Here are a few of my favorites! 🚀
						</p>
					</div>
				</div>
			</BlurFade>
			<div
				class="mx-auto grid max-w-[800px] grid-cols-1 gap-3 sm:grid-cols-1"
			>
				{#each DATA.projects as project, id}
					<BlurFade delay={BLUR_FADE_DELAY * 1.5 + id * 0.05}>
						<ProjectCard
							href={project.href}
							title={project.title}
							description={project.description}
							dates={project.dates}
							tags={project.technologies}
							image={project.image}
							links={project.links}
							class={id === DATA.projects.length - 1 && DATA.projects.length % 2 !== 0 ? 'sm:col-span-2' : ''}
						/>
					</BlurFade>
					<Divide class="mx-auto my-4 h-1 w-full max-w-[800px] bg-muted-foreground" />
				{/each}
			</div>
		</div>
	</section>
	<section id="work">
		<div class="flex min-h-0 flex-col gap-y-3">
			<BlurFade delay={BLUR_FADE_DELAY}>
				<h2 class="text-xl font-bold">Work Experience</h2>
			</BlurFade>
			{#each DATA.work as work, id}
				<BlurFade delay={BLUR_FADE_DELAY * 1.2 + id * 0.05}>
					<ResumeCard {...work} />
				</BlurFade>
			{/each}
		</div>
	</section>
	<section id="education">
		<div class="flex min-h-0 flex-col gap-y-3">
			<BlurFade delay={BLUR_FADE_DELAY}>
				<h2 class="text-xl font-bold">Education</h2>
			</BlurFade>
			{#each DATA.education as edu, id}
				<BlurFade delay={BLUR_FADE_DELAY * 1.2 + id * 0.05}>
					<ResumeCard
						logoUrl={edu.logoUrl}
						company={edu.school}
						subtitle={edu.degree}
						start={edu.start}
						end={edu.end}
					/>
				</BlurFade>
			{/each}
		</div>
	</section>
	<section id="publications">
		<div class="flex min-h-0 flex-col gap-y-3">
			<BlurFade delay={BLUR_FADE_DELAY}>
				<h2 class="text-xl font-bold">Publications</h2>
			</BlurFade>
			{#each DATA.publications.slice(0, 3) as pub, id}
				<BlurFade delay={BLUR_FADE_DELAY * 1.2 + id * 0.05}>
					<div class="flex items-start justify-between rounded-lg bg-card text-card-foreground">
						<div class="flex-1">
							<h3 class="text-xs font-semibold leading-none sm:text-sm">{pub.title}</h3>
							<p class="mt-1 text-xs text-muted-foreground sm:text-sm">{@html pub.authors}</p>
							<p class="mt-1 text-xs text-muted-foreground sm:text-sm">
								<span class="italic">{pub.venue}</span>
								{#if pub.award}
									<span class="ml-2 text-xs font-medium text-blue-600 dark:text-blue-400">🏆 {pub.award}</span>
								{/if}
							</p>
						</div>
						<div class="ml-4 flex gap-2">
							{#each pub.links as link}
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-8 w-8"
									title={link.type}
								>
									<svelte:component this={link.icon} class="h-4 w-4" />
								</a>
							{/each}
						</div>
					</div>
				</BlurFade>
			{/each}
			<div class="overflow-hidden">
				{#if showAllPublications}
					<div 
						transition:slide={{
							duration: 400,
							easing: quartOut
						}}
						class="flex flex-col gap-y-3 pt-3"
					>
						{#each DATA.publications.slice(3) as pub, id}
							<div class="flex items-start justify-between rounded-lg bg-card text-card-foreground">
								<div class="flex-1">
									<h3 class="text-xs font-semibold leading-none sm:text-sm">{pub.title}</h3>
									<p class="mt-1 text-xs text-muted-foreground sm:text-sm">{@html pub.authors}</p>
									<p class="mt-1 text-xs text-muted-foreground sm:text-sm">
										<span class="italic">{pub.venue}</span>
										{#if pub.award}
											<span class="ml-2 text-xs font-medium text-blue-600 dark:text-blue-400">🏆 {pub.award}</span>
										{/if}
									</p>
								</div>
								<div class="ml-4 flex gap-2">
									{#each pub.links as link}
										<a
											href={link.href}
											target="_blank"
											rel="noopener noreferrer"
											class="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-8 w-8"
											title={link.type}
										>
											<svelte:component this={link.icon} class="h-4 w-4" />
										</a>
									{/each}
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>
			{#if DATA.publications.length > 3}
				<button
					on:click={() => showAllPublications = !showAllPublications}
					class="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
				>
					{showAllPublications ? 'Show less' : `Show ${DATA.publications.length - 3} more publications`}
					<svelte:component this={showAllPublications ? ChevronUp : ChevronDown} class="h-4 w-4" />
				</button>
			{/if}
		</div>
	</section>
	<section id="skills">
		<div class="flex min-h-0 flex-col gap-y-3">
			<BlurFade delay={BLUR_FADE_DELAY}>
				<h2 class="text-xl font-bold">Skills</h2>
			</BlurFade>
			<div class="flex flex-wrap gap-1">
				{#each DATA.skills as skill, id}
					<BlurFade delay={BLUR_FADE_DELAY * id + 0.002}>
						<Badge>{skill}</Badge>
					</BlurFade>
				{/each}
			</div>
		</div>
	</section>
	<section id="contact">
		<div
			class="grid w-full items-center justify-center gap-4 px-4 py-12 text-center md:px-6"
		>
			<BlurFade delay={BLUR_FADE_DELAY * 2}>
				<div class="space-y-3">
					<div
						class="inline-block rounded-lg bg-foreground px-3 py-1 text-sm text-background"
					>
						Contact
					</div>
					<h2 class="text-3xl font-bold tracking-tight sm:text-5xl">
						Get in Touch
					</h2>
					<p
						class="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
						Have a question or want to work together? Feel free to email me at sujitvaradhan4atgmaildotcom or connect on Linkedin!
					</p>
				</div>
			</BlurFade>
		</div>
	</section>
</main>
