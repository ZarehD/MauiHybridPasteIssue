function initDropZone(dropZoneElement, inputFile) {
	const evtPaste = 'paste';
	const evtDragEnter = 'dragenter';
	const evtDragOver = 'dragover';
	const evtDragLeave = 'dragleave';
	const evtDrop = 'drop';
	const evtChange = 'change';
	const evtInput = 'input';
	const cssHover = 'hover';
	const fmtText = 'text';

	function onDragHover(e) {
		e.preventDefault();
		dropZoneElement.classList.add(cssHover);
	}
	function onDragLeave(e) {
		e.preventDefault();
		dropZoneElement.classList.remove(cssHover);
	}
	function onDrop(e) {
		e.preventDefault();
		dropZoneElement.classList.remove(cssHover);

		if (e.dataTransfer.files.length > 0) {
			inputFile.files = e.dataTransfer.files;
			const event = new Event(evtChange, { bubbles: true });
			inputFile.dispatchEvent(event);
		}
		else {
			pasteText(
				e.target,
				e.dataTransfer.getData(fmtText));
		}
	}
	function onPaste(e) {
		if (e.clipboardData.files.length > 0) {
			inputFile.files = e.clipboardData.files;
			const event = new Event(evtChange, { bubbles: true });
			inputFile.dispatchEvent(event);
		}
		else {
			pasteText(
				e.target,
				e.clipboardData.getData(fmtText));
		}
	}

	function pasteText(target, data) {
		if (target === undefined) return;
		if (data === undefined) return;

		const newline = '\n';// '\r\n';
		const start = target.selectionStart;
		const end = target.selectionEnd;
		target.setRangeText(data + newline, start, end);
		target.selectionStart = target.selectionEnd = target.value.length;

		const ie = new Event(evtInput, { bubbles: true });
		target.dispatchEvent(ie);
	}

	dropZoneElement.addEventListener(evtPaste, onPaste);
	dropZoneElement.addEventListener(evtDragEnter, onDragHover);
	dropZoneElement.addEventListener(evtDragOver, onDragHover);
	dropZoneElement.addEventListener(evtDragLeave, onDragLeave);
	dropZoneElement.addEventListener(evtDrop, onDrop);

	return {
		dispose: () => {
			dropZoneElement.removeEventListener(evtPaste, onPaste);
			dropZoneElement.removeEventListener(evtDragEnter, onDragHover);
			dropZoneElement.removeEventListener(evtDragOver, onDragHover);
			dropZoneElement.removeEventListener(evtDragLeave, onDragLeave);
			dropZoneElement.removeEventListener(evtDrop, onDrop);
		}
	}
}
