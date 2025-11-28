import html2canvas from 'html2canvas';
// @ts-ignore - gif.js doesn't have types
import GIF from 'gif.js';

export async function captureFrames(element: HTMLElement, duration: number = 3000, fps: number = 10): Promise<HTMLCanvasElement[]> {
    const frames: HTMLCanvasElement[] = [];
    const frameCount = Math.floor((duration / 1000) * fps);
    const interval = 1000 / fps;

    for (let i = 0; i < frameCount; i++) {
        await new Promise(resolve => setTimeout(resolve, interval));

        const canvas = await html2canvas(element, {
            backgroundColor: null,
            scale: 0.5, // Reduce size for better performance
            logging: false,
        });

        frames.push(canvas);
    }

    return frames;
}

export async function createGIF(frames: HTMLCanvasElement[], filename: string = 'meliuz-ad.gif'): Promise<string | undefined> {
    if (frames.length === 0) return;

    return new Promise<string>((resolve, reject) => {
        const gif = new GIF({
            workers: 2,
            quality: 10,
            width: frames[0].width,
            height: frames[0].height,
            repeat: 0, // 0 = loop forever
            workerScript: '/gif.worker.js', // We'll need to copy this
        });

        // Add all frames to the GIF
        frames.forEach((canvas) => {
            gif.addFrame(canvas, { delay: 100 }); // 100ms = 10fps
        });

        gif.on('finished', (blob: Blob) => {
            const url = URL.createObjectURL(blob);

            // Trigger download
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();

            // Return the URL but don't revoke it (we need it for history)
            resolve(url);
        });

        gif.on('error', (error: Error) => {
            console.error('GIF creation error:', error);
            reject(error);
        });

        gif.render();
    });
}
