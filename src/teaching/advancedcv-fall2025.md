---
layout: layouts/teaching-course.njk
title: "MCEN 5228: Advanced Computer Vision"
description: Advanced Computer Vision at the University of Colorado Boulder.
permalink: /teaching/advancedcv-fall2025.html
nav: teaching
show_back_link: false

course_code: MCEN 5228
course_name: Advanced Computer Vision
subtitle: Geometry and Learning-based Methods in Computer Vision
term: Fall 2025

banner: /img/teaching/AdvancedCV-Class-Banner/Slide1.PNG
banner_alt: Advanced Computer Vision course banner

quick_info:
  piazza_url: https://piazza.com/colorado/fall2025/mcen5228009
  instructor: Chahat Deep Singh
  rows:
    - label: Course Materials
      text: "This page: lecture slides and assignments"
    - label: Announcements & Questions
      text: Piazza
      url: https://piazza.com/colorado/fall2025/mcen5228009
      external: true
    - label: Submissions & Grades
      text: Canvas

---

## Course Description

Welcome to MCEN 5228-005: Advanced Computer Vision course by Prof. Chahat Deep Singh at the University of Colorado, Boulder. This is an advanced graduate course that deals with classical (or geometric) and deep learning methods in computer vision. This course starts by exploring the mathematical foundations of computer vision and advances to the recent deep learning advancements. The course objective is to introduce formal tools in perception for students who are interested in Robot Autonomy and 3D Perception. This course will explore camera sensor and calibration, image formation, single-view geometry, projective transformation, multi-view geometry, structure from motion, optical flow, computational imaging methods, radiance fields, volumetric rendering, and deep learning-based depth and reconstruction methods.

**Note:** Pre-requisites include Linear Algebra and proficiency with Python (or any other scripting language).  
Students **DO NOT** require an understanding of computer vision before enrolling in this course.

## Course Logistics

All the course announcements will be made through Piazza, which will be the main mode of communication during this course. Sign up for [**Piazza**](https://piazza.com/colorado/fall2025/mcen5228009) here, if you haven't. Please do NOT contact the Instructor or the TA via email unless it is an emergency. DO NOT contact the Instructor or the TA on any social media platform such as Facebook or WhatsApp (please respect their privacy) regarding course content. **Canvas** will only be used for Grading and uploading student assignments.

## Software Environment

<div class="sw-stack" aria-label="Course software">
  <span class="sw-chip"><i class="fa-brands fa-python" aria-hidden="true"></i> Python 3</span>
  <span class="sw-chip">OpenCV</span>
  <span class="sw-chip">PyTorch</span>
  <span class="sw-chip">NumPy</span>
  <span class="sw-chip">scikit-learn</span>
  <span class="sw-chip">Matplotlib</span>
  <a class="sw-chip sw-chip--link" href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-google" aria-hidden="true"></i> Google Colab</a>
</div>

Assignments use Google Colab. You can get free Google Colab with GPU access for 1 year. A tutorial can be found [**here**](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/Ef_HcHb-AoJOriYYtxN7f98B3oG3cpPRlJ1u9YgnpqmZqA?e=QqqoV4). Alternatively, students are allowed to use their local machines for assignments.

<h2 id="advancedcv-lectures">Lectures</h2>

| No. | Topic | Slides |
|---:|---|:---:|
| 1. | Introduction | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EWzj6FwNNflNkWmwf45gkz8BBBxEpUDnsv93FnLnU5heTg?e=NWiS4t) |
| 2. | Image Formation | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EeDs7FFs59pPlKOX3BJ1qv0B33sYjIXHl7_IOKiugYeUhQ?e=lh14I4) |
| 3. | All About Features! | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EbQwnu3O7e1EpKF3Cz9EMT8BGYdKkxoiSXAC9PAiZ3p1Kw?e=kn3szk) |
| 4. | Projections and Transformations | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EZf_87VOLXRGhI52hvu4AzMB93wvMNir4EiTKw6fo-mkdA?e=IuhQas) |
| 5. | Non-Rigid Transformation and Camera Models | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EaoFAc5p8TBDoQsJk3XJblwBuWkiE9JgyBTGgPuzg0BGCQ?e=9JVOEX) |
| 6. | Camera Calibration and Intro to Computer Graphics | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EWwTtvx9zpFKjPI45uUgbRYBikKrYUV0tSikM9GRMYhyow?e=xUkiyC) |
| 7. | Curves and Rendering | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EQmFLl5EDaFAlRwXuLgvQY4BVYkirdjYT4bnh2K5jRT_8A?e=s6Eput) |
| 8. | Single View Geometry | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/IQDT49wQssW2T7YVGukuYaTlAbkmt78Rz1xswQUQNIZkfDM?e=WPDehE) |
| 9. | Intro to Computational Imaging | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/ESMJeeGTgKBKiK7Vk5OmEIIBxZMnYrGK8mrECIt5jFve6A?e=NEgtKp) |
| 10. | Coded Deep Depth | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EQowfdmV3KBEnkOTBWINmCoB_UdkLHp2Mj3WjPZOEkl45A?e=XOLLuq) |
| 10b. | Coded Deep Depth - 2 | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/ERQOdLBgtgNLk3PCWcbuJIoBrIfFZalh82ng0vUhelzWUg?e=ys5cRy) |
| 11. | Two View Geometry and Stereopsis | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/Eaf0dSX70FVLu4CQQnSaCHYBQEYZNZqmkWyQ2tirrwlJ4Q?e=gXOdZr) |
| 12. | Structure from Motion - 1 | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EaTiJ0Zu_WxEuR-GNb_EJYwBIM0BA5Q3hPYozT-A4IIB2Q?e=3fDz1B) |
| 13. | Structure from Motion - 2 | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EUr5GhB3DAZNqZU2fWUw0osBfJ52LxE3SqomtGJHT1Khcw?e=ATVSDr) |
| 14. | Volumetric Rendering | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EXtDwlnxOHVOkLRnoeEJhbQBrebJKAW1lN7ZrVWok5In-w?e=03IFnN) |
| 15. | Neural Radiance Fields | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EZ9x--_E0PVHqpW7tN91B6IBe426BYre_YkuFc79Dv1eug?e=xJdfnZ) |
| 16. | More NeRFs | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EfiSagE95dxFsW_NVtbUFvIBwQfCcPzi5exsucF-KeXvyQ?e=aMU1wB) |
| 17. | 3D Gaussian Splatting | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/ETYf8z0vjvFLrqDgO4cz1wcBrShAPKC3CdR4cuVNDNzRig?e=7mG3tB) |
| 18. | Motion Fields and Optical Flow | [Link](https://o365coloradoedu-my.sharepoint.com/:b:/g/personal/chsi1006_colorado_edu/EdyvJOVUBrpCmXx5bISctUEBEFPpMnGC950G_AOTJG18TA?e=xfvtnZ) |

<h2 id="advancedcv-assignments">Assignments</h2>

This course consists of four assignments that are to be done in groups of **TWO**, one in-class midterm exam and one homework to be submitted **individually**. During this course, you are allowed to discuss concepts among your team members or other class members but DO NOT copy each other. For further details, read the Collaboration Policy and Honor Code.

| No. | Assignment | Release Date | Due Date |
|---:|---|:---:|:---:|
| 0. | [Python Tutorial](https://colab.research.google.com/github/cs231n/cs231n.github.io/blob/master/python-colab.ipynb#scrollTo=qVrTo-LhL9eS) \| [OpenCV Tutorial](https://colab.research.google.com/drive/1b-LlTfcJR9lGzilay8z7NHqyD4ItnDsB?usp=sharing) | — | — |
| 1. | [P1: Panorama!](https://colab.research.google.com/drive/1bU_OAJUjFJ54Qqh-tCoWJRwQBe2T6Vn-?usp=sharing) | Sep 01 | Sep 22 |
| 2. | [Homework: Calibrate My Camera](https://colab.research.google.com/drive/1myxPNeH5my6UFm_rD-rCKAuIQCtfZ9mU?usp=sharing) | Sep 23 | Sep 29 |
| 3. | P2: Coded Deep Depth [Part 1](https://colab.research.google.com/drive/1M9t9gxG-1Yeb7DXVzPOBNC77q97Pq7xj?usp=sharing) \| [Part 2](https://colab.research.google.com/drive/1k_TQLih9xIZ3j_c8weAFaOq2OOd2xONr?usp=sharing) | Sep 30 | Oct 20 |
| 4. | P3: Blob the Builder [Part 1](https://colab.research.google.com/drive/1VbKRHL0ICznVLjisC5cO2615s1JsX3u_?usp=sharing) \| [Part 2](https://colab.research.google.com/drive/1Odq1fwaBIpGlpA82lBfzos0e_oBlbOCr?usp=sharing) | Oct 25 | Nov 19 |
| 5. | MidTerm (In-Class) | Nov 11 | — |
| 6. | [P4: Monocular Visual Odometry](https://colab.research.google.com/drive/1c3AtkShXPlfQGGVqcTrg4a6L-2PIiofw?usp=sharing) | Dec 2 | Dec 12 |

## Late Policy

This course is fast-paced, with concepts building upon each other. Staying up to date with the course is crucial. Late assignments incur a 20% penalty per day, but we understand life happens. You have a total of **six late days** for this course that can be used across different assignments (except the final project). To get full credit on a 2-day-late assignment, you'd need to use two late days. Late days can only be spent as full days (i.e., you can't use only half a late day for an assignment you submit 12 hrs late). If you are using a late day, mention it in the **title of your submission as "USING X LATE DAY(S)"** and post a comment on Canvas about the usage of a late day. We expect you to keep track of the number of late days you have remaining and notify us of the usage of one or more late days. We will default to a penalty if we don't see the mention of late-day usage as a comment on Canvas on that particular assignment.

## Collaboration Policy and Honor Code

Collaboration is encouraged, but it is essential to understand the distinction between collaboration and cheating. Cheating is strictly prohibited and will result in serious consequences. Cheating may be defined as using or attempting to use unauthorized assistance, material, or study aids in academic work or examinations. Some examples of cheating are: collaborating on a take-home exam or homework unless explicitly allowed; copying homework; handing in someone else's work as your own; and plagiarism. You are welcome to collaborate with your peers on Piazza and in person. However, it's important that the work you submit is an expression of your understanding, and not merely something you copied from a peer. So, we place strict limits on collaboration: Firstly, you must clearly cite your collaborators by name at the top of your report. This includes Piazza posts reference. You may not share or copy each other's code. You can discuss how your code works and the concepts it implements, but you can't just show someone your code. You may use free and publicly available sources, such as books, journals and conference publications, and web pages, as research material for your answers. (You will not lose points for using external sources.) You may not use any service that involves payment, and you must clearly and explicitly cite all outside sources and materials that you made use of. We consider the use of uncited external sources as portraying someone else's work as your own, and as such, it is a violation of the University's policies on academic dishonesty. Instances will be dealt with harshly and typically result in a failing course grade. Unless otherwise specified, you should assume that the [**CU Boulder Code of Academic Integrity**](https://catalog.colorado.edu/graduate/academic-integrity/) applies. Unless otherwise specified, you should assume that the CU Boulder Code of Academic Integrity applies.

For previous courses offered by Chahat Deep Singh, please visit [**here**](../teaching.html) or [**here**](https://chahatdeep.github.io/teaching.html#teaching).
