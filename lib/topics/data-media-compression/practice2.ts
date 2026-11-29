import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "data-media-compression-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "data-media-compression-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "text-ascii-unicode",
        marks: 3,
        question:
          "In 8-bit ASCII, uppercase `'A'` has denary code `65` (`01000001`). Show how to find the denary, hexadecimal, and 8-bit binary ASCII code for uppercase `'H'`.",
        hints: [
          "ASCII alphabet codes run consecutively: count how many letters `'H'` lies after `'A'` (`65 + 7`).",
        ],
        modelAnswer:
          "Because ASCII letter codes are consecutive, 'H' is 7 positions after 'A', giving denary 65 + 7 = 72. In 8-bit binary (64 + 8), 72 is 01001000. Splitting into two 4-bit nibbles (0100 = 4 and 1000 = 8) gives 48 in hexadecimal.",
        markScheme: [
          {
            point: "Finds the denary ASCII code `72` (`65 + 7`).",
            keywords: ["72", "denary 72", "= 72"],
          },
          {
            point: "Converts `72` accurately to 8-bit binary `01001000`.",
            keywords: ["01001000", "0100 1000"],
          },
          {
            point: "Converts `01001000` to hexadecimal `48`.",
            keywords: ["48", "hex 48", "hexadecimal 48"],
          },
        ],
        commonError:
          "Making a fencepost counting error (`73`, which is `'I'`) or omitting the leading `0` to write 7-bit binary `1001000`.",
      },
      {
        id: "data-media-compression-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "text-ascii-unicode",
        marks: 4,
        question:
          "A plain-text news article contains `8,192` characters (including spaces and punctuation). Calculate its exact uncompressed size in `KiB` when encoded in **(a)** 8-bit Extended ASCII and **(b)** 16-bit Unicode, showing your working, and explain why the two sizes differ.",
        hints: [
          "Convert bits per character to bytes first: `8 bits = 1 byte` for Extended ASCII and `16 bits = 2 bytes` for 16-bit Unicode.",
          "Divide total bytes by `1,024` (IEC binary kibibytes) and compare how many bits each character requires.",
        ],
        modelAnswer:
          "(a) 8-bit Extended ASCII uses 1 byte per character, so 8,192 bytes ÷ 1,024 = 8 KiB. (b) 16-bit Unicode uses 2 bytes per character, so (8,192 × 2) bytes ÷ 1,024 = 16 KiB. The Unicode file is twice as large because it allocates double the bits per character in order to represent far more world scripts and emojis.",
        markScheme: [
          {
            point: "Calculates 8-bit Extended ASCII size as `8 KiB` (`1` byte per character).",
            keywords: ["8 kib", "8kib"],
          },
          {
            point: "Calculates 16-bit Unicode size as `16 KiB` (`2` bytes per character).",
            keywords: ["16 kib", "16kib"],
          },
          {
            point: "Shows division by `1,024` for IEC `KiB`.",
            keywords: ["1024", "1,024"],
          },
          {
            point: "Explains Unicode doubles the file size because each character uses twice as many bits/bytes to represent more languages/symbols.",
            keywords: ["twice", "double", "more bits", "more bytes"],
          },
        ],
        commonError:
          "Dividing by `1,000` instead of `1,024` (giving `8.192 KiB` and `16.384 KiB`) or forgetting to divide bits by `8`.",
      },
      {
        id: "data-media-compression-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "sound-representation",
        marks: 4,
        question:
          "A **stereo** (`2`-channel) podcast intro is recorded at `24,576 Hz` with `16`-bit sample resolution for `10 seconds`. Show full non-calculator working to find its exact uncompressed file size in `KiB`.",
        hints: [
          "Write the full fraction `(24576 × 16 × 10 × 2) ÷ (8 × 1024)` before multiplying.",
          "Cancel `24,576 ÷ 1,024 = 24` and `16 ÷ 8 = 2`, then multiply the small numbers left.",
        ],
        modelAnswer:
          "Total bits = 24,576 × 16 × 10 × 2 channels. Dividing by 8 converts bits to bytes (16 ÷ 8 = 2 bytes per sample), and dividing by 1,024 converts bytes to KiB (24,576 ÷ 1,024 = 24). Multiplying the cancelled factors gives 24 × 2 × 10 × 2 = 960 KiB.",
        markScheme: [
          {
            point: "Includes the `× 2` multiplier for two stereo channels in the sound formula.",
            keywords: ["× 2", "* 2", "2 channels", "two channels"],
          },
          {
            point: "Divides bits by `8` to convert to bytes (`16 ÷ 8 = 2` bytes per sample).",
            keywords: ["÷ 8", "/ 8", "dividing by 8", "divide by 8", "2 bytes"],
          },
          {
            point: "Divides bytes by `1,024` for IEC `KiB` (`24,576 ÷ 1,024 = 24`).",
            keywords: ["1024", "1,024"],
          },
          {
            point: "Correct final uncompressed size `960 KiB`.",
            keywords: ["960"],
          },
        ],
        commonError:
          "Omitting the `× 2` stereo factor (obtaining `480 KiB`) or dividing by `1,000` instead of `1,024`.",
      },
      {
        id: "data-media-compression-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "sound-representation",
        marks: 4,
        question:
          "A music producer increases a recording's sample resolution from `8` bits to `24` bits. Explain **two** audio quality improvements and **two** practical drawbacks of this change.",
        hints: [
          "Compare `2⁸ = 256` amplitude levels against `2²⁴ ≈ 16.7 million` levels: what happens to quantisation rounding error and dynamic range?",
          "Compare `1` byte per sample against `3` bytes per sample: how are storage space and network transmission affected?",
        ],
        modelAnswer:
          "Increasing resolution to 24 bits provides roughly 16.7 million discrete amplitude levels instead of 256, which greatly reduces quantisation error and background hiss so the digital sound matches the original wave much more closely. It also delivers a much wider dynamic range between quietest and loudest passages. However, it triples the uncompressed file size (3 bytes per sample instead of 1), requiring far more storage space, and increases network bandwidth usage and download/streaming times.",
        markScheme: [
          {
            point: "Finer amplitude steps (`~16.7M` levels vs `256`) reduce quantisation error / rounding noise / hiss for higher accuracy.",
            keywords: ["quantisation", "quantization", "hiss", "rounding", "16.7", "closely"],
          },
          {
            point: "Provides a wider dynamic range between quietest and loudest sounds.",
            keywords: ["dynamic range", "quietest", "loudest"],
          },
          {
            point: "Triples file size (`3` bytes vs `1` byte per sample), consuming significantly more storage space.",
            keywords: ["triple", "more storage", "larger file", "three times"],
          },
          {
            point: "Requires more network bandwidth and causes slower uploads, downloads, or streaming.",
            keywords: ["bandwidth", "slower", "download", "upload", "streaming"],
          },
        ],
        commonError:
          "Writing that higher sample resolution captures 'more samples per second' — that describes sample *rate*, not sample *resolution*!",
      },
      {
        id: "data-media-compression-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "bitmap-images",
        marks: 4,
        question:
          "A `1,024 × 512` bitmap banner uses a `16`-colour palette. Explain how to find its minimum colour depth and show full non-calculator working to calculate its exact pixel data size in `KiB`.",
        hints: [
          "Never plug `16` straight in as bits! Solve {{2^n = 16}} to get the colour depth in bits per pixel.",
          "Write `(1024 × 512 × colour depth) ÷ (8 × 1024)` and cancel `1,024` immediately.",
        ],
        modelAnswer:
          "Since 2^4 = 16, a 16-colour palette requires a minimum colour depth of 4 bits per pixel. Total bits = 1,024 × 512 × 4. Dividing by 8 converts bits to bytes and dividing by 1,024 converts bytes to KiB: (1,024 × 512 × 4) ÷ (8 × 1,024) = (512 × 4) ÷ 8 = 512 ÷ 2 = 256 KiB.",
        markScheme: [
          {
            point: "Determines minimum colour depth is `4` bits per pixel because `2⁴ = 16`.",
            keywords: ["4 bits", "4-bit", "2^4"],
          },
          {
            point: "Divides total pixel bits by `8` to convert to bytes.",
            keywords: ["÷ 8", "/ 8", "dividing by 8", "divide by 8", "bytes"],
          },
          {
            point: "Divides bytes by `1,024` (cancelling the width factor `1,024`).",
            keywords: ["1024", "1,024"],
          },
          {
            point: "Exact pixel data size `256 KiB`.",
            keywords: ["256"],
          },
        ],
        commonError:
          "Plugging `16` colours directly into the formula as `16` bits per pixel (giving `1,024 KiB` instead of `256 KiB`).",
      },
      {
        id: "data-media-compression-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "bitmap-images",
        marks: 3,
        question:
          "Explain what happens to the appearance and file size of a bitmap graphic when its **image resolution** is doubled along both width and height while colour depth stays unchanged.",
        hints: [
          "Substitute `2W` and `2H` into `Width × Height`: what single factor multiplies the total number of pixels?",
          "Describe both the visual sharpness effect and the exact storage-size scaling.",
        ],
        modelAnswer:
          "Doubling both width and height increases the total pixel count by a factor of four (2 × 2 = 4). Visually, packing four times as many pixels captures finer detail so the image looks sharper and shows much less pixelation when enlarged. However, with colour depth unchanged, the uncompressed file size quadruples and demands far more storage space and bandwidth.",
        markScheme: [
          {
            point: "Total pixel count increases by a factor of `4` (`2 × 2 = 4` times as many pixels).",
            keywords: ["factor of four", "four times", "quadruple", "2 × 2", "4 times"],
          },
          {
            point: "Image looks sharper with finer detail and less pixelation when enlarged.",
            keywords: ["sharper", "detail", "pixelation", "less blocky"],
          },
          {
            point: "Uncompressed file size increases fourfold, requiring more storage space or bandwidth.",
            keywords: ["more storage", "bandwidth", "quadruples", "larger file"],
          },
        ],
        commonError:
          "Stating that doubling both width and height only *doubles* the file size instead of multiplying it by `4`.",
      },
      {
        id: "data-media-compression-p3-q07",
        kind: "written",
        difficulty: "warmup",
        guideRef: "iec-storage-units",
        marks: 3,
        question:
          "Explain the difference between **IEC binary storage units** (`KiB, MiB, GiB`) and **SI decimal storage units** (`kB, MB, GB`), and explain why a `1 TB` hard drive reports a smaller number in `GiB` inside an operating system.",
        hints: [
          "State the exact multiplier used by IEC binary prefixes versus SI decimal prefixes, then apply it to `10¹²` bytes divided by `1,024³`.",
        ],
        modelAnswer:
          "IEC binary units increase in powers of 1,024 (2^10), whereas SI decimal units increase in powers of 1,000 (10^3). Because a drive advertised as 1 TB contains 1,000,000,000,000 bytes while 1 GiB equals 1,024^3 bytes (which is larger than 1 GB), dividing those same bytes into larger GiB units gives fewer units (about 931 GiB) even though no capacity is missing.",
        markScheme: [
          {
            point: "IEC binary prefixes scale by `1,024` (`2¹⁰`) per step.",
            keywords: ["1024", "1,024", "2^10"],
          },
          {
            point: "SI decimal prefixes scale by `1,000` (`10³`) per step.",
            keywords: ["1000", "1,000", "10^3"],
          },
          {
            point: "Because each `GiB` (`1,024³` B) is larger than `1 GB` (`1,000³` B), the same total bytes divide into fewer `GiB` (`~931 GiB`) with no data missing.",
            keywords: ["931", "fewer", "larger", "no capacity", "same bytes"],
          },
        ],
        commonError:
          "Claiming the drive is faulty or that the missing `69 GiB` was consumed solely by hidden factory files.",
      },
      {
        id: "data-media-compression-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "iec-storage-units",
        marks: 4,
        question:
          "A `2 GiB` memory card already holds `512 MiB` of system software. The remaining free space is filled with uncompressed `2,048 × 1,024` pixel photographs at `24`-bit True Colour. Show full working to find how many complete photographs fit.",
        hints: [
          "Convert `2 GiB` to `MiB` using `× 1,024` first, then subtract `512 MiB` to find free space.",
          "Convert `24` bits to `3` bytes per pixel and cancel `(2048 × 1024 × 3) ÷ (1024 × 1024)` to get one photo's size in `MiB`.",
        ],
        modelAnswer:
          "Total card capacity = 2 × 1,024 = 2,048 MiB. Subtracting the existing files leaves 2,048 - 512 = 1,536 MiB of free space. Each 24-bit photograph uses 3 bytes per pixel, so 1 photo = (2,048 × 1,024 × 3) ÷ (1,024 × 1,024) = 2 × 1 × 3 = 6 MiB. Dividing 1,536 ÷ 6 gives exactly 256 complete photographs.",
        markScheme: [
          {
            point: "Converts `2 GiB` into `2,048 MiB` (`2 × 1,024`).",
            keywords: ["2048", "2,048"],
          },
          {
            point: "Subtracts system software to obtain `1,536 MiB` free space.",
            keywords: ["1536", "1,536"],
          },
          {
            point: "Calculates the size of one `24`-bit photo as `6 MiB` (`3` bytes/pixel).",
            keywords: ["6 mib", "6mib"],
          },
          {
            point: "Divides `1,536 ÷ 6` to find `256` complete photographs.",
            keywords: ["256"],
          },
        ],
        commonError:
          "Treating `2 GiB` as `2,000 MiB` (`1,488 MiB` free) or forgetting to divide `24` bits by `8` (`48 MiB` per photo).",
      },
      {
        id: "data-media-compression-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "lossless-lossy-compression",
        marks: 4,
        question:
          "A `16`-pixel monochrome icon row (`1` byte per pixel) is `BBBBBBWWWWBBBBBB`. Apply **Run-Length Encoding (RLE)** using `2` bytes per `(count, colour)` pair to show: (a) the encoded output, (b) the compressed size in bytes, (c) the bytes saved, and (d) why the two `B` runs cannot be merged into `12B`.",
        hints: [
          "Split the row only where adjacent pixels change colour: `BBBBBB | WWWW | BBBBBB` (`3` runs).",
          "Multiply the number of runs by `2` bytes per pair, subtract from `16` bytes for the saving, and think about reconstructing pixel order.",
        ],
        modelAnswer:
          "(a) Encoding consecutive runs from left to right gives 6B 4W 6B. (b) Three pairs at 2 bytes each give a compressed size of 6 bytes. (c) Compared with the 16-byte raw row, this saves 16 - 6 = 10 bytes. (d) The two B runs cannot be merged because RLE only groups adjacent identical items; combining separated runs destroys pixel positions and prevents exact lossless reconstruction.",
        markScheme: [
          {
            point: "Correct RLE output `6B 4W 6B` (three separate runs).",
            keywords: ["6b 4w 6b", "6b4w6b", "(6,b)", "(6, b)"],
          },
          {
            point: "Compressed size is `6 bytes` (`3 × 2`).",
            keywords: ["6 bytes"],
          },
          {
            point: "Bytes saved is `10 bytes` (`16 − 6`).",
            keywords: ["10 bytes"],
          },
          {
            point: "Explains merging separated runs loses pixel order/position so the original row cannot be losslessly reconstructed.",
            keywords: ["position", "order", "adjacent", "consecutive", "reconstruct"],
          },
        ],
        commonError:
          "Merging the start and end `B` runs into `12B 4W`, which destroys where the white pixels belong!",
      },
      {
        id: "data-media-compression-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "lossless-lossy-compression",
        marks: 4,
        question:
          "Compare **lossless** and **lossy** compression across four criteria: how data is altered, reversibility during decompression, typical file-size reduction, and an appropriate real-world file type for each.",
        hints: [
          "Contrast statistical pattern coding (`zero data lost`, exact restoration) with permanent deletion of imperceptible data.",
          "Include typical reduction ranges (`~20%–60%` vs `~70%–95%`) and name one authentic file type/format for both methods.",
        ],
        modelAnswer:
          "Lossless compression encodes repeated statistical patterns without deleting any information, whereas lossy compression permanently removes perceptually redundant details humans barely notice. On decompression, lossless restores an exact, bit-for-bit identical original file, while lossy is irreversible and cannot recover the deleted data. Lossless yields moderate size reductions (roughly 20% to 60%), whereas lossy produces dramatically smaller files (around 70% to 95% smaller). Lossless is required for source code, spreadsheets, or ZIP and PNG files, while lossy suits streaming music, video, and web photos in MP3, MP4, or JPEG formats.",
        markScheme: [
          {
            point: "Alteration: lossless uses repeated patterns with zero data removed, while lossy permanently deletes redundant/imperceptible data.",
            keywords: ["permanently", "redundant", "pattern", "without deleting"],
          },
          {
            point: "Reversibility: lossless restores the exact identical original, whereas lossy cannot recover deleted data.",
            keywords: ["exact", "identical", "irreversible", "cannot recover"],
          },
          {
            point: "Reduction: lossless gives moderate savings (`~20–60%`), while lossy achieves dramatically smaller sizes (`~70–95%`).",
            keywords: ["dramatically", "moderate", "70%", "95%", "much smaller"],
          },
          {
            point: "Appropriate real-world file types/formats given for both lossless (`ZIP`, `PNG`, code, text) and lossy (`MP3`, `JPEG`, `MP4`, streaming media).",
            keywords: ["zip", "png", "mp3", "jpeg", "source code"],
          },
        ],
        commonError:
          "Describing only one compression type per criterion instead of making explicit paired comparisons across all four points.",
      },
    ],
  },
  {
    id: "data-media-compression-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "data-media-compression-p4-q01",
        kind: "written",
        difficulty: "core",
        guideRef: "text-ascii-unicode",
        marks: 3,
        question:
          "Explain why **Standard ASCII (`7`-bit)** cannot encode a global chat message containing English, Arabic, Mandarin Chinese, and emojis, and explain how **Unicode** solves this while remaining compatible with ASCII.",
        hints: [
          "State how many distinct characters 7-bit ASCII supports (`2⁷`) versus 16-bit and 32-bit Unicode.",
          "Mention how Unicode maps its first `128` code points (`U+0000` to `U+007F`).",
        ],
        modelAnswer:
          "Standard 7-bit ASCII only offers 2^7 = 128 unique codes, which covers basic English letters, digits, punctuation, and control codes but leaves no room for non-Latin scripts or emojis. Unicode solves this by using 16 to 32 bits per character (1 to 4 bytes in UTF-8), providing 65,536 or more codes (over a million code points in total) across every world language and emoji. For backward compatibility, Unicode's first 128 code points (U+0000 to U+007F) match Standard ASCII identically.",
        markScheme: [
          {
            point: "7-bit Standard ASCII only provides `128` (`2⁷`) character codes, insufficient for non-Latin scripts and emojis.",
            keywords: ["128", "2^7"],
          },
          {
            point: "Unicode uses `16` to `32` bits per character (`65,536` or more codes; over a million code points in total) to cover all world languages and emojis.",
            keywords: ["16", "32", "million", "65,536"],
          },
          {
            point: "Unicode maintains backward compatibility because its first `128` code points (`U+0000`–`U+007F`) match ASCII identically.",
            keywords: ["first 128", "backward", "identical", "u+0000"],
          },
        ],
        commonError:
          "Claiming Unicode 'uses fewer bits than ASCII' or omitting how the first `128` code points ensure backward compatibility.",
      },
      {
        id: "data-media-compression-p4-q02",
        kind: "written",
        difficulty: "challenge",
        guideRef: "text-ascii-unicode",
        marks: 4,
        question:
          "Explain how lowercase and uppercase ASCII letters are related in binary using `'A' = 65` (`01000001`) and `'a' = 97` (`01100001`), and use this rule to find the denary and 8-bit binary ASCII codes for lowercase `'k'`.",
        hints: [
          "Subtract `97 − 65` and check which single bit changes between `01000001` and `01100001`.",
          "Count `10` steps from `'a' = 97` to `'k'` (`97 + 10`), then convert to 8-bit binary (`64 + 32 + 8 + 2 + 1`).",
        ],
        modelAnswer:
          "Every lowercase ASCII letter has a denary code exactly 32 higher than its uppercase counterpart (97 - 65 = 32). In 8-bit binary, adding 32 simply flips bit 5 (the 32s bit, 00100000) from 0 to 1. Counting 10 positions after 'a' (97) gives 'k' = 97 + 10 = 107 (matching 'K' = 75 plus 32). Converting 107 (64 + 32 + 8 + 2 + 1) to 8-bit binary produces 01101011.",
        markScheme: [
          {
            point: "States that lowercase ASCII letters sit `32` above their uppercase equivalents.",
            keywords: ["32"],
          },
          {
            point: "Identifies that in binary this flips just bit 5 (the `32`s bit / `00100000`).",
            keywords: ["bit 5", "32s bit", "00100000", "flips"],
          },
          {
            point: "Calculates denary code `107` for lowercase `'k'`.",
            keywords: ["107"],
          },
          {
            point: "Converts `107` accurately to 8-bit binary `01101011`.",
            keywords: ["01101011", "0110 1011"],
          },
        ],
        commonError:
          "Adding `11` instead of `10` (giving `108`, which is `'l'`) or forgetting to flip the `32`s bit (giving uppercase `'K' = 01001011`).",
      },
      {
        id: "data-media-compression-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "sound-representation",
        marks: 4,
        question:
          "A voice memo is recorded in **mono** for **`3` minutes** at a sample rate of `16,384 Hz` with `8`-bit sample resolution. Calculate its exact uncompressed size in `KiB`, showing every conversion step clearly.",
        hints: [
          "Convert `3` minutes into seconds first (`3 × 60 = 180 seconds`)!",
          "Cancel `8 ÷ 8 = 1` and `16,384 ÷ 1,024 = 16`, then compute `16 × 180`.",
        ],
        modelAnswer:
          "First convert the duration to seconds: 3 × 60 = 180 seconds. With mono (1 channel), total bits = 16,384 × 8 × 180. Dividing by 8 gives 1 byte per sample (16,384 × 180 bytes), and dividing by 1,024 converts bytes to KiB: (16,384 ÷ 1,024) × 180 = 16 × 180 = 2,880 KiB.",
        markScheme: [
          {
            point: "Converts `3` minutes to `180` seconds (`3 × 60`).",
            keywords: ["180"],
          },
          {
            point: "Divides total bits by `8` (`8 bits = 1 byte` per sample).",
            keywords: ["÷ 8", "/ 8", "dividing by 8", "1 byte"],
          },
          {
            point: "Divides bytes by `1,024` for IEC `KiB` (`16,384 ÷ 1,024 = 16`).",
            keywords: ["1024", "1,024"],
          },
          {
            point: "Correct final uncompressed size `2,880 KiB`.",
            keywords: ["2880", "2,880"],
          },
        ],
        commonError:
          "Leaving duration as `3` instead of multiplying by `60` (`48 KiB` instead of `2,880 KiB`) or dividing by `1,000`.",
      },
      {
        id: "data-media-compression-p4-q04",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sound-representation",
        marks: 4,
        question:
          "An uncompressed **stereo** (`2`-channel) sound file lasts `32 seconds`, occupies exactly `4 MiB`, and uses `16`-bit sample resolution. Show full working to find the **sample rate** in `Hz`.",
        hints: [
          "Convert `4 MiB` into bytes (`4 × 1,024 × 1,024`), keeping powers of `2` unmultiplied so they cancel cleanly.",
          "Notice each stereo time-slice uses `2 bytes × 2 channels = 4 bytes`, so `32 seconds` uses `128 bytes × Sample Rate`!",
        ],
        modelAnswer:
          "Convert 4 MiB to bytes: 4 × 1,024 × 1,024 bytes (or 4,096 KiB). At 16 bits (2 bytes) per sample across 2 stereo channels, every time-slice takes 4 bytes, so total bytes = Sample Rate × 4 × 32 = Sample Rate × 128. Rearranging gives Sample Rate = (4 × 1,024 × 1,024) ÷ 128. Since 1,024 ÷ 128 = 8, this simplifies to 4 × 8 × 1,024 = 32 × 1,024 = 32,768 Hz.",
        markScheme: [
          {
            point: "Converts `4 MiB` using IEC `1,024` (`4,096 KiB` or `4 × 1,024 × 1,024` bytes).",
            keywords: ["4096", "4,096", "1,024 × 1,024", "1024 × 1024"],
          },
          {
            point: "Accounts for `16 bits = 2 bytes` per sample and `2` stereo channels (`4` bytes per stereo sample pair).",
            keywords: ["2 bytes", "4 bytes", "÷ 8", "/ 8"],
          },
          {
            point: "Divides total bytes by `128` (`4 × 32`) to isolate `32 × 1,024`.",
            keywords: ["128", "32 × 1,024", "32 × 1024"],
          },
          {
            point: "Exact final sample rate `32,768 Hz`.",
            keywords: ["32768", "32,768"],
          },
        ],
        commonError:
          "Forgetting the `× 2` stereo channels (yielding `65,536 Hz`) or dividing by `1,000` instead of `1,024`.",
      },
      {
        id: "data-media-compression-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "bitmap-images",
        marks: 4,
        question:
          "A digital camera saves an uncompressed `2,048 × 1,536` pixel image using `24`-bit True Colour, plus a `256 KiB` metadata header. Calculate the **exact total file size in `KiB`**, showing full non-calculator cancellation.",
        hints: [
          "Convert `24` bits per pixel immediately to `3` bytes per pixel (`24 ÷ 8`).",
          "Cancel `2,048 ÷ 1,024 = 2` to find pixel data in `KiB`, then remember to add the `256 KiB` metadata header!",
        ],
        modelAnswer:
          "Each 24-bit pixel uses 24 ÷ 8 = 3 bytes. Pixel data in KiB = (2,048 × 1,536 × 3) ÷ 1,024. Cancelling 2,048 ÷ 1,024 = 2 gives 2 × 1,536 × 3 = 3,072 × 3 = 9,216 KiB (9 MiB). Adding the metadata header gives a total file size of 9,216 + 256 = 9,472 KiB.",
        markScheme: [
          {
            point: "Converts `24`-bit colour depth to `3` bytes per pixel (`24 ÷ 8`).",
            keywords: ["3 bytes", "÷ 8", "/ 8"],
          },
          {
            point: "Divides pixel bytes by `1,024` for IEC `KiB` (`2,048 ÷ 1,024 = 2`).",
            keywords: ["1024", "1,024"],
          },
          {
            point: "Finds pure pixel data size `9,216 KiB` (`9 MiB`).",
            keywords: ["9216", "9,216"],
          },
          {
            point: "Adds the `256 KiB` metadata header to obtain `9,472 KiB`.",
            keywords: ["9472", "9,472"],
          },
        ],
        commonError:
          "Stopping after calculating pixel data (`9,216 KiB` / `9 MiB`) and forgetting to add the explicitly given `256 KiB` metadata header.",
      },
      {
        id: "data-media-compression-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "bitmap-images",
        marks: 3,
        question:
          "A retro icon designer needs `100` distinct colours for a bitmap sprite. Determine the **minimum colour depth** in bits per pixel, calculate how many **unused spare colours** remain, and explain why a `6`-bit palette would be insufficient.",
        hints: [
          "Test successive powers of `2` around `100`: compare {{2^6}} and {{2^7}}.",
          "Subtract `100` from the total colours supported by the minimum valid bit depth.",
        ],
        modelAnswer:
          "A 6-bit palette only supports 2^6 = 64 distinct colours, which is fewer than the 100 required. Therefore the minimum colour depth is 7 bits per pixel, supporting 2^7 = 128 colours. This leaves 128 - 100 = 28 unused spare colour codes.",
        markScheme: [
          {
            point: "Explains `6` bits only provide `2⁶ = 64` colours, which is too few for `100`.",
            keywords: ["64"],
          },
          {
            point: "States minimum colour depth is `7` bits per pixel (`2⁷ = 128` colours).",
            keywords: ["7 bits", "7-bit", "128"],
          },
          {
            point: "Calculates `28` spare unused colours (`128 − 100`).",
            keywords: ["28"],
          },
        ],
        commonError:
          "Jumping straight to `8` bits (`256` colours) without noticing `7` bits (`128` colours) already covers `100` shades.",
      },
      {
        id: "data-media-compression-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "iec-storage-units",
        marks: 3,
        question:
          "To calculate the uncompressed size in **`MiB`** of a `3`-minute **stereo** audio clip sampled at `44,100 Hz` with `16`-bit resolution, a student writes `(44100 × 16 × 3) ÷ (8 × 1000 × 1000)`. Identify all **three** mistakes in this expression and state how to fix each one.",
        hints: [
          "Check three details: the duration unit (`minutes` vs `seconds`), the channel count (`stereo`), and the `MiB` divisor.",
          "Write down each missing or incorrect factor explicitly.",
        ],
        modelAnswer:
          "First, the duration of 3 minutes must be converted into seconds by multiplying by 60 to give 180 seconds instead of 3. Second, because the audio is stereo, the numerator must also be multiplied by 2 for the two channels. Third, converting bytes to IEC MiB requires dividing by 1,024 × 1,024 rather than 1,000 × 1,000.",
        markScheme: [
          {
            point: "Must convert `3` minutes into `180` seconds (`× 60`).",
            keywords: ["180", "60", "seconds"],
          },
          {
            point: "Must multiply numerator by `2` for two stereo channels.",
            keywords: ["× 2", "* 2", "multiplied by 2", "multiply by 2", "two channels", "2 channels"],
          },
          {
            point: "Must divide by `1,024 × 1,024` instead of `1,000 × 1,000` for IEC `MiB`.",
            keywords: ["1024", "1,024"],
          },
        ],
        commonError:
          "Spotting the `1000` vs `1024` error while overlooking either the minutes-to-seconds (`× 60`) conversion or the missing stereo (`× 2`) factor.",
      },
      {
        id: "data-media-compression-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "iec-storage-units",
        marks: 4,
        question:
          "A high-speed link uploads data steadily at `512 KiB` per second. Calculate the exact time in **seconds** to upload a batch of `12` uncompressed `1,024 × 768` pixel images stored at `32`-bit (`4`-byte) colour depth, showing full working.",
        hints: [
          "Find 1 image in `KiB` or `MiB`: `(1024 × 768 × 4) ÷ 1024 = 3,072 KiB = 3 MiB`!",
          "Multiply by `12` images (`36 MiB`) and notice `512 KiB/s = 0.5 MiB/s` (`2` seconds per `MiB`).",
        ],
        modelAnswer:
          "Each 32-bit image occupies (1,024 × 768 × 4 bytes) ÷ 1,024 = 3,072 KiB = 3 MiB. Across 12 images, the total batch size is 12 × 3 = 36 MiB (36,864 KiB). Since 1 MiB = 1,024 KiB, the upload speed is 0.5 MiB per second (2 seconds per MiB). Dividing 36 MiB by 0.5 MiB/s gives an exact upload time of 72 seconds.",
        markScheme: [
          {
            point: "Calculates one image size as `3 MiB` (`3,072 KiB`).",
            keywords: ["3 mib", "3072", "3,072"],
          },
          {
            point: "Calculates total batch size as `36 MiB` (`36,864 KiB`).",
            keywords: ["36 mib", "36864", "36,864"],
          },
          {
            point: "Applies IEC `1,024` to express speed as `0.5 MiB/s` (or converts batch to `KiB` using `1,024`).",
            keywords: ["1024", "1,024", "0.5 mib"],
          },
          {
            point: "Exact upload duration `72 seconds`.",
            keywords: ["72"],
          },
        ],
        commonError:
          "Dividing by `1,000` instead of `1,024` (producing a messy decimal) or forgetting to divide `32` bits by `8`.",
      },
      {
        id: "data-media-compression-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "lossless-lossy-compression",
        marks: 4,
        question:
          "A web developer builds a site containing **(i)** a downloadable Python calculator script (`calc.py`), **(ii)** a background music clip, and **(iii)** a gallery of product photographs. Recommend lossless or lossy compression (with a suitable format) for each item and justify your choices.",
        hints: [
          "Ask which file breaks completely if a single character is changed, versus which media files benefit from imperceptible data removal.",
          "Name specific formats (`ZIP`, `MP3`/`AAC`, `JPEG`) and briefly explain *how* the lossy formats shrink files.",
        ],
        modelAnswer:
          "(i) The Python script must use lossless compression such as ZIP so every character is restored identically; permanently altering or deleting even one bit causes syntax errors and stops the code from running. (ii) The background music clip should use lossy MP3 or AAC, which applies perceptual music shaping to remove frequencies outside human hearing and masked quiet sounds for fast streaming. (iii) The product photographs should use lossy JPEG, merging near-identical pixel shades that eyes barely notice so webpages load faster using less bandwidth.",
        markScheme: [
          {
            point: "Recommends lossless compression (e.g. `ZIP`) for the Python script so 100% of original characters are restored.",
            keywords: ["lossless", "zip"],
          },
          {
            point: "Justifies lossless for code: losing or altering even one bit causes syntax errors / corrupts the program so it cannot run.",
            keywords: ["syntax", "corrupt", "crash", "cannot run", "stops"],
          },
          {
            point: "Recommends lossy `MP3` / `AAC` for music, explaining perceptual music shaping removes inaudible or masked sounds.",
            keywords: ["mp3", "aac", "perceptual", "masked", "hearing"],
          },
          {
            point: "Recommends lossy `JPEG` for photos, explaining it merges near-identical shades for faster webpage loading / less bandwidth.",
            keywords: ["jpeg", "jpg", "shades", "load faster"],
          },
        ],
        commonError:
          "Naming 'lossy' for the music and photos without explaining *how* `MP3` and `JPEG` discard imperceptible details, or recommending lossy for code.",
      },
      {
        id: "data-media-compression-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "lossless-lossy-compression",
        marks: 4,
        question:
          "A `4 × 4` bitmap sprite (`1` byte per pixel) has rows:\n- Row 1: `R R R R`\n- Row 2: `R Y Y R`\n- Row 3: `R Y Y R`\n- Row 4: `R R R R`\n(a) Encode each row independently using RLE (`2` bytes per `(count, colour)` pair). (b) Compare the raw size and RLE size in bytes to state whether RLE saved space. (c) Explain why encoding a `4 × 4` alternating `R Y R Y` pattern instead would double the file size.",
        hints: [
          "Count consecutive runs row by row: Row 1 has `1` run (`4R`), Row 2 has `3` runs (`1R 2Y 1R`), Row 3 has `3` runs, Row 4 has `1` run.",
          "Multiply total runs (`8`) by `2` bytes per pair and compare with `16` bytes raw; then check what happens when every run has length `1`!",
        ],
        modelAnswer:
          "(a) Row 1: 4R; Row 2: 1R 2Y 1R; Row 3: 1R 2Y 1R; Row 4: 4R (8 runs in total). (b) The raw sprite uses 4 × 4 = 16 bytes, and RLE uses 8 × 2 = 16 bytes, so RLE saved 0 bytes (exact break-even with no space saved). (c) On an alternating pattern, no two adjacent pixels match, creating 16 runs of length 1; adding an extra count byte to every single pixel expands the output to 16 × 2 = 32 bytes, doubling the file size.",
        markScheme: [
          {
            point: "Encodes rows as `4R`, `1R 2Y 1R`, `1R 2Y 1R`, `4R` (`8` runs total).",
            keywords: ["4r", "1r 2y 1r", "8 runs"],
          },
          {
            point: "Calculates both raw size and RLE compressed size as `16 bytes` (`8 × 2`).",
            keywords: ["16 bytes"],
          },
          {
            point: "States RLE saved `0 bytes` (no space reduction; break-even).",
            keywords: ["0 bytes", "zero bytes", "break-even", "no space", "did not save"],
          },
          {
            point: "Explains the alternating pattern has `16` runs of length `1`, adding a count byte per pixel to give `32 bytes`.",
            keywords: ["32 bytes", "length 1", "count byte", "16 runs"],
          },
        ],
        commonError:
          "Reporting the compressed size as `8 bytes` (forgetting `× 2` bytes per pair) and falsely concluding that RLE saved half the space!",
      },
    ],
  },
];
