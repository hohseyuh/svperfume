import ExcelJS from 'exceljs';
import fs from 'fs';

async function generateAndRead() {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Sheet 1');

    // add dummy image
    // we need a valid base64 image or buffer
    const imgId = wb.addImage({
        base64: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
        extension: 'png',
    });

    ws.addImage(imgId, {
        tl: { col: 0.5, row: 0.5 } as any,
        br: { col: 1.5, row: 1.5 } as any,
        editAs: 'oneCell'
    });

    await wb.xlsx.writeFile('test.xlsx');
    console.log('Written test.xlsx');

    const wb2 = new ExcelJS.Workbook();
    await wb2.xlsx.readFile('test.xlsx');
    const ws2 = wb2.getWorksheet(1);

    if (ws2) {
        console.log('Reading back images from worksheet:');
        for (const img of ws2.getImages()) {
            console.log('Image Id:', img.imageId, 'Type:', img.type);
            console.log('Range TL:', img.range?.tl?.nativeRow, img.range?.tl?.nativeCol);

            const imgObj = wb2.getImage(Number(img.imageId));
            console.log('Image Object has buffer?', !!imgObj?.buffer);
            console.log('Image Object extension:', imgObj?.extension);
        }
    }
}

generateAndRead().catch(console.error);
