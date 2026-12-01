---
layout: layouts/teaching-course.njk
title: "MCEN 5228: Advanced Computer Vision"
description: Advanced Computer Vision at the University of Colorado Boulder, covering geometric and learning-based methods in computer vision.
permalink: /teaching/advancedcv-fall2026.html
nav: teaching

course_code: MCEN 5228
course_name: Advanced Computer Vision
subtitle: Geometry and Learning-based Methods in Computer Vision
term: Fall 2026

banner: /img/teaching/AdvancedCV-Class-Banner/Slide1.PNG
banner_alt: Advanced Computer Vision course banner

quick_info:
  canvas_url: https://canvas.colorado.edu/courses/139889
  piazza_url: https://piazza.com/colorado/fall2026/mcen5228010
  instructor: Chahat Deep Singh
  class_hours: "Tue/Thu, 3:30 PM–4:45 PM"
  location: "ECCS 1B14"
  rows:
    - label: Syllabus
      text: Download PDF
      url: /extras/teaching/MCEN5228-Fall2026-Syllabus.pdf
      external: true
    - label: Course Materials
      text: "This page: slides, recordings, notebooks, due dates, policies"
    - label: Announcements & Questions
      text: Piazza
      note: Sign up with your colorado.edu ID
      url: https://piazza.com/colorado/fall2026/mcen5228010
      external: true
    - label: Submissions & Grades
      text: Canvas
      url: https://canvas.colorado.edu/courses/139889
      external: true

# Only the five newest announcements are shown on the page.
# Use type: lecture | assignment | schedule | setup
announcements:

  - date: November 17, 2026
    date_iso: 2026-11-17
    type: assignment
    text: "P4: Monocular Visual Odometry is released. P4 is due Thursday, December 10, 2026."

  - date: November 2, 2026
    date_iso: 2026-11-02
    type: schedule
    text: "Course page updated with a PDF syllabus, grading weights, submission guidelines, and tips for working in pairs. The midterm is in class on Tuesday, November 10."

  - date: November 2, 2026
    date_iso: 2026-11-02
    type: lecture
    text: "Lecture 19 (Motion Fields and Optical Flow) slides and recording are now posted."

  - date: November 2, 2026
    date_iso: 2026-11-02
    type: assignment
    text: "P3: Blob The Builder is released on Nov 2."

  - date: October 30, 2026
    date_iso: 2026-10-30
    type: lecture
    text: "Lecture 18 (3D Gaussian Splatting) slides and recording are now posted."

  - date: October 27, 2026
    date_iso: 2026-10-27
    type: lecture
    text: "Lectures 16 and 17 (Neural Radiance Fields and More NeRFs) slides and recordings are now posted. Lecture 17 is online only and optional."

  - date: October 25, 2026
    date_iso: 2026-10-25
    type: lecture
    text: "Lectures 12 to 15 (Two-View Geometry, Structure from Motion and Volumetric Rendering) slides and recordings are now posted."

  - date: October 6, 2026
    date_iso: 2026-10-06
    type: assignment
    text: "P2: Coded Deep Depth is released and is due Tuesday, October 20, 2026."

  - date: October 6, 2026
    date_iso: 2026-10-06
    type: lecture
    text: "Lecture 11b (Project 2 Release) slides are now posted."

  - date: September 24, 2026
    date_iso: 2026-09-24
    type: lecture
    text: "Lecture 11 (Coded Deep Depth, part 2) slides and recording are now posted."

  - date: September 23, 2026
    date_iso: 2026-09-23
    type: schedule
    text: "No in-person class on September 29 and October 1 while Prof. Singh is at IROS in Pittsburgh. Pre-recorded lectures will be uploaded later."

  - date: September 23, 2026
    date_iso: 2026-09-23
    type: lecture
    text: "Lecture 10 (Coded Deep Depth) slides and recording are now posted."

  - date: September 22, 2026
    date_iso: 2026-09-22
    type: assignment
    text: "Homework: Calibrate My Camera is released and is due Wednesday, September 30, 2026."

  - date: September 17, 2026
    date_iso: 2026-09-17
    type: lecture
    text: "Lecture 9 (Introduction to Computational Imaging) slides and recording are now posted."

  - date: September 15, 2026
    date_iso: 2026-09-15
    type: lecture
    text: "Lecture 8 (Single View Geometry) slides and recording are now posted."

  - date: September 10, 2026
    date_iso: 2026-09-10
    type: lecture
    text: "Lecture 7 (Curves and Rendering) slides and recording are now posted."

  - date: September 8, 2026
    date_iso: 2026-09-08
    type: lecture
    text: "Lecture 6 (Camera Calibration and Introduction to Computer Graphics) slides and recording are now posted."

  - date: September 3, 2026
    date_iso: 2026-09-03
    type: lecture
    text: "Lecture 5 (Non-Rigid Transformation and Camera Models) slides and recording are now posted."

  - date: September 2, 2026
    date_iso: 2026-09-02
    type: assignment
    text: "P1: Panorama! is released and is due Monday, September 21, 2026."

  - date: September 1, 2026
    date_iso: 2026-09-01
    type: lecture
    text: "Lecture 4 (Projections and Transformations) slides and recording are now posted."

  - date: August 27, 2026
    date_iso: 2026-08-27
    type: setup
    text: "A free Google Colab account and its T4 GPU are sufficient for every assignment in this course."

  - date: August 27, 2026
    date_iso: 2026-08-27
    type: lecture
    text: "Lecture 3 (All About Features!) slides and recording are now posted."

  - date: August 26, 2026
    date_iso: 2026-08-26
    type: lecture
    text: "Lecture 2 (Image Formation) slides and recording are now posted."

  - date: August 20, 2026
    date_iso: 2026-08-20
    type: lecture
    text: "Lecture 1 (Introduction) slides and recording are now posted."

  - date: August 20, 2026
    date_iso: 2026-08-20
    type: schedule
    text: "Class location moved to ECCS 1B14 (previously Gold Biosciences Building A2B07)."


---


<h2 id="advancedcv-description">Course Description</h2>

Welcome to **MCEN 5228-010: Advanced Computer Vision**, taught by Prof. Chahat Deep Singh at the University of Colorado Boulder. This advanced graduate course covers classical, geometric, and deep learning methods in computer vision. The course begins with the mathematical foundations of computer vision and progresses to recent deep-learning advances. Its objective is to introduce formal perception tools for students interested in robot autonomy and 3D perception.

Topics include camera sensors and calibration, image formation, single-view geometry, projective transformations, multi-view geometry, structure from motion, optical flow, computational imaging, radiance fields, volumetric rendering, and deep-learning-based depth and reconstruction methods.

**Prerequisites:** Linear algebra and proficiency with Python or another scripting language. Prior computer vision experience is **not required**.

<h2 id="advancedcv-logistics">Course Logistics</h2>

All course announcements will be made through [Piazza](https://piazza.com/colorado/fall2026/mcen5228010), which is the main mode of communication during the course.

Please do not contact the instructor by email unless the matter is an emergency. Do not contact the instructional staff through social-media platforms regarding course content. **Canvas** will be used only for grading and assignment submissions.

<h2 id="advancedcv-software">Software Environment</h2>

<div class="sw-stack" aria-label="Course software">
  <span class="sw-chip"><i class="fa-brands fa-python" aria-hidden="true"></i> Python 3</span>
  <span class="sw-chip">OpenCV</span>
  <span class="sw-chip">PyTorch</span>
  <span class="sw-chip">NumPy</span>
  <span class="sw-chip">scikit-learn</span>
  <span class="sw-chip">Matplotlib</span>
  <a class="sw-chip sw-chip--link" href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-google" aria-hidden="true"></i> Google Colab</a>
</div>

<p>Assignments run on Google Colab. You may also work on your own machine.</p>

<div class="sw-gpu">
  <div class="sw-gpu__icon" aria-hidden="true"><i class="fa-solid fa-microchip"></i></div>
  <div class="sw-gpu__body">
    <p class="sw-gpu__title">The free GPU is enough</p>
    <p>Only <strong>P2 Part 2</strong> and <strong>P3 Part 2</strong> need a GPU. The free Colab tier gives you an NVIDIA T4 (16 GB), which handles both, so <strong>you do not need to pay for anything in this course</strong>.</p>
    <p class="sw-gpu__steps"><span>Runtime</span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span>Change runtime type</span><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span>T4 GPU</span></p>
    <p class="sw-gpu__note">Colab Pro (about $10 per month) is optional and only makes training faster.</p>
  </div>
</div>

<h3 id="advancedcv-training-time">Training time</h3>

<p>Rough estimates. Free-tier sessions disconnect, but the starter notebooks checkpoint each epoch to Google Drive and resume automatically. Start early regardless.</p>

<div class="sw-times">
  <div class="sw-time">
    <p class="sw-time__name">P2: Coded Deep Depth, Part 2</p>
    <div class="sw-time__row"><span>Free tier (T4)</span><strong>2 to 4 hours</strong></div>
    <div class="sw-time__row"><span>Colab Pro (A100)</span><strong>45 to 75 minutes</strong></div>
  </div>
  <div class="sw-time">
    <p class="sw-time__name">P3: Blob the Builder, Part 2</p>
    <div class="sw-time__row"><span>Free tier (T4)</span><strong>About 25 minutes</strong></div>
    <div class="sw-time__row"><span>Colab Pro (A100)</span><strong>About 10 minutes</strong></div>
  </div>
</div>


<h2 id="advancedcv-lectures">Lectures</h2>

Slides are posted here before each lecture. Recordings are added after class.

|No.|Topic|Slides|Video<sup>&dagger;</sup>|
|-:|-|:-:|:-:|
|1|Introduction|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQA1JR_VlGPfRbEvoeiTAesEATJyOoyeANFJeXDpsK7_krM?e=Sw5VOl)|[Link](https://cuboulder.zoom.us/rec/share/RwdF-3iL-q8V5VRzjIn7rkmaZG5SYNO2MS_tGlQFZWlkqYkKouyVCH7eTjkMdfvi.QOz13hJMGttfW3uh)|
|2|Image Formation|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQCaScbo8z1QRIhUeQcFBLBzAZA39DBZOrQLjJCezMmvvic?e=uO9suE)|[Link](https://cuboulder.zoom.us/rec/share/7mNdUWT42jYLS5cgfJugH3qOjy7QGTP3NwStvVeFFteh9Jc8UzF87rMLitQPCaQI.kYcyJV-nFMrp2MOx)|
|3|All About Features!|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDbDEJTPiKLQLN18CUeZwtpAeMK_Y92W8-P82j4suh_h1M?e=B5Gm3D)|[Link](https://cuboulder.zoom.us/rec/share/TtlpkWWAcN4uIyvvi7pP6zf51SMjDu0FzEaTyiYiCLErIuHy_0eo0pF80QGaF5Nr.KH59IV_jb0--kf9_)|
|4|Projections and Transformations|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQD0DxA0k4JFRaJsXJklDLhuAYCvNRGa4O0Ll0Do9qZuyHg?e=hSerlP)|[Link](https://cuboulder.zoom.us/rec/share/i42D0EW1S_FMl_FWSYZKVy77_b7nVDnGNChEKRy4Susg6XJuhFPhLSMv5lQ9CJt-.svAUfILTsJurxKMG)|
|5|Non-Rigid Transformation and Camera Models|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQAFY2u4PKAmSq2LjJVPEYK1AacPRAEtVVCQ8XYIZsMQ2Ag?e=kLwQfb)|[Link](https://cuboulder.zoom.us/rec/share/h6Tp9Jhf4lHrb5ujeyEKZo8Hv_IOMYd6gfNcBP-uvGZyKwPf6bzmSiem1kkdJ-Xl.WG-pO6MxxOq7646z)|
|6|Camera Calibration and Intro to Computer Graphics|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQD8SZiLMmeVSY5Sog0SudziAdHWneqBHGsKbR32s-LSjiY?e=Ask28z)|[Link](https://cuboulder.zoom.us/rec/share/gb9lNslqiA9hU9YcheFedZgO5jnfZSLF_ikJ4uXdacMCDXlv--N4n7mtrDZV4xty.m1Xcx1NaJJuYC6V0)|
|7|Curves and Rendering|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQCwRSC5_m7RTrdlYcorU8d7AYgMSYZD9w-M1zqLDmk41N0?e=YcOrOX)|[Link](https://cuboulder.zoom.us/rec/share/g68zr65BKCxOyNY8ZZNgL6Nk8H0IaaK0ZvUEjQ6v5GMYdIooSNd6JpGnZaJ86zxd.19zramtwazzJpvQ-)|
|8|Single View Geometry|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDXVTBwf7EoTaSpdzA3J3YhAS-9J0wnmbl9vOuOd3USyTo?e=cLbEdB)|[Link](https://cuboulder.zoom.us/rec/share/qVwuz73Zxf433oKtxFrXCKgLq4M7_7u-kIuOB0waBNI09pORb2EX4-swNa-NCMUl.IUSeel4HO1AttmKG?startTime=1789508042000)|
|9|Introduction to Computational Imaging|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDVRuEqVtx8QYrFaYmvhusXAdH5hXOCcHfkJsqt82sjhKc?e=i6i83c)|[Link](https://cuboulder.zoom.us/rec/share/YWykfs81DsFiaJbA7YdaJm2iqsvFIliF6yLUSRQ-Qzb_OStXLdsA1caN4JHSvXd6.OLi7vHDZHkgRNnSH)|
|10|Coded Deep Depth|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQCyexnnsiPbSLA5RbzUM2WuAT80sMows9O9vVeSy_19dgU?e=QvB2a6)|[Link](https://cuboulder.zoom.us/rec/share/UNv6UpZCWD6TBiQbPO0fh8rWOVv9UVIcYnvsyfiOizhaHRKaFB3WpT5BfBWpLTOp.q316LeGVssn_1mgg)|
|11|Coded Deep Depth — 2|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQALE_djqBrjQaOXGo_tUmhMAakMnBigGSJdoomH1JjsMGc?e=jhTKat)|[Link](https://cuboulder.zoom.us/rec/share/WWpNS0gqG4pzP8tayjIRME0iVOwBsTw5wzvkt8fXoj7fOdPtNex2tfX-4mSMfx7K.hGll7gAY8X2762Cn)|
|11b|Project 2 Release|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQC5cc8n-MGfTp01t8TTFGpSARsQZowf0pOJ3YoJh7gDRBw?e=rjvIiX)|—|
|12|Two-View Geometry and Stereopsis|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQATnOr3-aTnSbzGphAbsNn3ASFK9h9ckn4xMdt9xtlfwQ4?e=iIzPSf)|[Link](https://cuboulder.zoom.us/rec/share/RCvatodqMqut1MngmRIw8apH4elcyEZhwhB3TU4SD7Yze3G8WmniTiTUIcZb0Ca4.i_YJsmBJeS48by57)|
|13|Structure from Motion — 1|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQC5keeEYJJnQa-q18_-IpJiATwn-j4xHmPI8dJWrZB3-J8?e=OmiIpV)|[Link](https://cuboulder.zoom.us/rec/share/nM7piJ-DSoaf2jQygKJkNFDhHpPd_KXc3iY5p2gL9ag58O8CrZfJlcxG-3fxNJvU.p4wPZnKPccYZOPhf)|
|14|Structure from Motion — 2|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQCBs1337XhRRaM6MlO0HKjQAWMTmYnEExRyHlz-p_TBO90?e=K4ts3g)|[Link](https://cuboulder.zoom.us/rec/share/fIlSdXdrJnIgskU9ABrb2HxvfDO38QenTki6dHGoQZaFmBQNXdRrBbdxyoDEu3ca.HtRaKF3LhlgbyfKF)|
|15|Volumetric Rendering|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDhSrSuERBRSIqt0qWr5zj4AYl22pQQ_V8rxnPNycfz1Kc?e=diXEY7)|[Link](https://cuboulder.zoom.us/rec/share/Akr-LwVo2PfdpU2tiKIORBy_FIcyj-zRkD9kmX0WGm5w5XVDTJmzJReTavcneiM9.ScmA0t63qyJE4dxf)|
|16|Neural Radiance Fields|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQA7vnll0DaqQ4OUNT7mvMxBAUooJivKNI7KH9Dd7B-Pv3U?e=O3uZOB)|[Link](https://cuboulder.zoom.us/rec/share/762CzIiyNP8WxXpDJXB9gD5-IBseGZUJgcw7xzblst8dDLW9dg4C5MwIthfSeh-I.ta2SLNSFj64Ik5hg)|
|17|More NeRFs (online only, optional)|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQC7mNEfMCqSSKGxLFUiVUWCAaEyjbBurdOqypu_B1uM63g?e=w5JODt)|[Link](https://o365coloradoedu-my.sharepoint.com/:v:/g/personal/chsi1006_colorado_edu/IQDUd5D1RDB6SriH-7fE2FDAAc660htdlMUP_W4cXbiB0tM?e=KDEwI6)|
|18|3D Gaussian Splatting|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQCHRCfcfbY2QqfDes1ZOPsvARgZDoW2GyS-wYQzU60MTuI?e=c9i8ZE)|[Link](https://cuboulder.zoom.us/rec/share/CYc3YPDnwO5YJXDZaEnAmIHqO4dPMoxDaDl3OjbGU1L7SfCbYDNvzGx1hLqh6f3g.b8gmsJjfIGdKu23D)|
|19|Motion Fields and Optical Flow|[Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDkXZ0IanlpTK8H0Vi52t3jASOCMLKJ2kHwScmxt7z5CVY?e=zEyTHo)|[Link](https://cuboulder.zoom.us/rec/share/LI1niU2H0aRQa7RcQ499Fx8vnkUA9Gbvo1srlnylDkqNUjxy9KPZoZoTJ5EAjQEc.gjzGHW7R_g3XCU82)|
|20|Introduction to Deep Learning and Neural Networks|—|—|
|21|Neural Network Architectures|—|—|
|22|More Neural Networks and Transformers|—|—|
|23|Diffusion Models|—|—|
|24|AI Applications in Computer Vision — 1|—|—|
|25|AI Applications in Computer Vision — 2|—|—|
|26|Neuromorphic Vision and Robot Autonomy|—|—|

<p class="course-table-note"><span class="course-table-note__marker">&dagger;</span> Lecture videos are available only to CU Boulder members signed in with a <code>colorado.edu</code> account.</p>

<h2 id="advancedcv-assignments">Assignments and Grading</h2>

This course consists of four assignments and one homework, all of which may be completed in groups of **two**, plus one in-class midterm examination. Solving and submitting the homework **individually** earns **25% extra credit**.

Students may discuss concepts with team members and other class members, but may not copy another student's work. Refer to the Collaboration Policy and Honor Code below for details.

|No.|Assignment|Release Date|Due Date|Weight|
|-:|-|:-:|:-:|:-:|
| 0. | [Python Tutorial](https://colab.research.google.com/github/cs231n/cs231n.github.io/blob/master/python-colab.ipynb#scrollTo=qVrTo-LhL9eS) \| [OpenCV Tutorial](https://colab.research.google.com/drive/1b-LlTfcJR9lGzilay8z7NHqyD4ItnDsB?usp=sharing) | — | — |—|
|1|[P1: Panorama!](https://colab.research.google.com/drive/1bU_OAJUjFJ54Qqh-tCoWJRwQBe2T6Vn-?usp=sharing)|Sep 2|Sep 21|16%|
|2|[Homework: Calibrate My Camera](https://colab.research.google.com/drive/1myxPNeH5my6UFm_rD-rCKAuIQCtfZ9mU?usp=sharing)|Sep 22|Sep 30|8%|
|3|P2: Coded Deep Depth — [Part 1](https://colab.research.google.com/drive/1M9t9gxG-1Yeb7DXVzPOBNC77q97Pq7xj?usp=sharing) / [Part 2](https://colab.research.google.com/drive/1k_TQLih9xIZ3j_c8weAFaOq2OOd2xONr?usp=sharing)|Sep 30|Oct 20|20%|
|4|P3: Blob the Builder — [Part 1](https://colab.research.google.com/drive/1VbKRHL0ICznVLjisC5cO2615s1JsX3u_?usp=sharing) / [Part 2](https://colab.research.google.com/drive/1LZpd2YHQXgyrBsYZkb0mMBQPJDopkjn4?usp=sharing)|Nov 2|Dec 10|25%|
|5|Midterm — In Class|Nov 10|—|15%|
|6|[P4: Monocular Visual Odometry](https://colab.research.google.com/drive/1c3AtkShXPlfQGGVqcTrg4a6L-2PIiofw?usp=sharing)|Nov 17|Dec 10|16%|
| | **Total** | | | **100%** |

<h2 id="advancedcv-pairs">Working in Pairs</h2>

Projects are done in pairs, but each partner should understand every part of the submission. Splitting the work so that one person writes all the code and the other writes the report means each of you misses half of what the project teaches. Some ways to divide the work:

- **Work through the core algorithm together.** Pair-program the key step of each project (for example, homography estimation in P1) or implement it separately and compare results.
- **Split by role, then swap.** One partner leads the implementation and the other leads experiments and the report; switch roles on the next project.
- **Review each other's work.** Before submitting, each partner reads and runs the other's code and edits the other's sections of the report.

Each report should end with a short **Contributions** paragraph stating what each partner did.

<h2 id="advancedcv-submission">Submission Guidelines</h2>

These apply to every project. Each project's release slides list the specific results its report must include.

Submit **one zip file per group on Canvas**, named `student1_student2_pN.zip` (for example, `smith_lee_p1.zip`) and no larger than **300 MB**. It must contain:

1. **`Report.pdf`**: your report, typeset in LaTeX using the IEEE Transactions or Conference format.
2. **`PN.txt`**: the link to your Google Colab notebook (for example, `P1.txt`). Set the notebook's sharing to **Anyone with the link** so it can be opened for grading, but do not post or send the link to anyone outside your group.
3. **A PDF export of your Colab notebook** with all outputs and results visible.

The report must:

- Show the input and output images for each step of the pipeline, and the final results for every dataset. Put all images in `Report.pdf`.
- Explain the design choices you made and how you handled difficult cases, as each project asks.
- Cite collaborators and outside sources (see the Collaboration Policy below) and end with a **Contributions** paragraph.

A reference PDF for each project is posted on Piazza. If you are using late days, follow the steps in the Late Policy below.

<h2 id="advancedcv-late-policy">Late Policy</h2>

This course is fast-paced, with concepts building upon each other, so staying current is important. Late assignments incur a **20% penalty per day**.

Students have a total of **six late days** that may be used across assignments, except the final project. Late days must be used as full days. For example, receiving full credit on an assignment submitted two days late requires using two late days.

When using late days:

1. Include **“USING X LATE DAY(S)”** in the submission title.
2. Add a Canvas comment identifying the late-day usage.
3. Track the number of late days remaining.

A late penalty will be applied when late-day usage is not identified in the Canvas submission.

<h2 id="advancedcv-honor-code">Collaboration Policy and Honor Code</h2>

Collaboration is encouraged, but students must understand the distinction between collaboration and cheating. Cheating is strictly prohibited and may include using unauthorized assistance, materials, or study aids; collaborating when collaboration is not permitted; copying homework; submitting another person's work; or plagiarism.

Students may collaborate through Piazza and in person, but submitted work must reflect each student's own understanding.

The following limits apply:

- Clearly cite collaborators by name at the top of the report, including relevant Piazza posts.
- Do not share or copy code.
- Discussion of concepts and how code works is permitted.
- Free and publicly available books, journal articles, conference papers, and webpages may be used as research materials.
- Paid solution services may not be used.
- Clearly and explicitly cite all outside sources and materials.

<h3 id="advancedcv-ai">Use of AI Tools</h3>

You may not use generative AI tools (such as ChatGPT, Claude, Gemini, or Copilot) to write any text you submit, including your report. You may use them to check your own writing for errors such as spelling and grammar. Submitting AI-written text is treated as unauthorized assistance under the Honor Code.

Uncited use of external sources is treated as presenting another person's work as your own and violates university academic-integrity policy. Unless otherwise specified, the [CU Boulder Code of Academic Integrity](https://catalog.colorado.edu/graduate/academic-integrity/) applies.

