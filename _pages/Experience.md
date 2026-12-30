---
title: "Experience 📃"
permalink: /Experience/
author_profile: true
redirect_from:
  - /Experience
---
## Current Research

### **LLM Unlearning via Adversarial Training – Columbia University**
*Ongoing · Advised by Prof. Junfeng Yang and Dr. Yaniv Nemcovesky (Postdoc)*

I'm working on making unlearning in large language models more reliable. Unlearning aims to remove specific knowledge from a trained model, but that knowledge can often be recovered through attacks. To address this, I develop adversarial training techniques that make unlearning more robust to knowledge recovery. I also build pipelines that evaluate unlearning methods on how well they forget, how much general capability they retain, and how well they resist attacks. I use these in large-scale fine-tuning experiments to measure how much adversarial training helps.

## Research Internships

### **[Explainability in Graph Neural Networks for Jet Tagging – IIT Kanpur](/internship-jet-tagging/)** 
*2026 Annual HEP Conference IITK · [arXiv:2604.25885](https://arxiv.org/abs/2604.25885v1)*

I worked on developing GNN-based jet-tagging classifiers and combined them with explainable AI tools such as GNNExplainer and Shapley values to examine how the model makes its decisions. This work showed that high-performing models do not need to remain black boxes, and that their predictions can stay physically consistent while revealing the jet substructure features they learn.


### **[Knowledge Distillation in Super-Resolution – Brown University](/internship-super-resolution/)**  

I worked on applying super-resolution and knowledge distillation techniques to jet classification tasks. My work involved designing CNN-based models for high and low resolution inputs, implementing ESRGAN super-resolution model, and preparing multi-resolution datasets. The goal is to compress models while maintaining performance and improving scalability on large physics datasets.

### **[Multi-modal Semantic Communication for VQA – Intent Lab, IIT Kanpur](/internship-semantic-comm/)**  

I worked on a semantic communication framework for visual question answering using MU-DeepSC. I extended the system with Vision Transformer-based encoders and evaluated performance under noisy channel conditions. My work showed improved accuracy when using transformer-based semantic extractors compared to CNN-based baselines.

## Course Projects

### **[Realism-Driven Red-Teaming – COMS 6975: Language Generation and Summarisation](https://github.com/pabulblues/Realism-Driven-Red-Teaming)**
I studied whether automated red-teaming can find attacks on language models that are both effective and realistic. I built a pipeline using PPO and RAFT that trains an attacker model on real user requests, raising attack success from 0.97% to 28.3% against GPT-2-Alpaca. I also trained classifiers to measure how closely attacks resemble real user prompts, and found that optimizing directly for their scores leads to reward hacking. This suggests that realistic training data is a more reliable route to realistic attacks than a learned realism reward.

### **[Privacy in Retrieval-Augmented Generation – CS787: Generative AI](https://github.com/pabulblues/CS787-Course-Project)**
The project focused on evaluating privacy risks in retrieval-augmented generation systems. A privacy evaluation pipeline was developed to study data leakage and mitigation strategies, and multiple defenses such as PII sanitization, summarization, and prompt engineering were benchmarked. The project also included membership inference audits using S-RAG to analyze privacy–utility trade-offs and implicit privacy risks in practical RAG deployments.

### **[Unsupervised Domain Adaptation – CS771: Introduction to Machine Learning](https://github.com/pabulblues/CS771-Mini-Project-2.git)**
This project focused on learning under domain shift without labeled target data. I studied methods such as pseudo-labeling, RandMix, and prototype-based alignment and evaluated their effectiveness in improving cross-domain generalization. The project emphasized practical challenges in deploying ML systems across changing data distributions.

### **[Predictive Modeling and Representation Learning – CS771: Introduction to Machine Learning](https://github.com/pabulblues/CS771-Course-Project.git)**
This project entailed building binary classification models across three datasets using approaches such as n-grams, XGBoost, and deep neural networks. We experimented with multiple feature representations and performed systematic hyperparameter tuning using GridSearchCV. The models achieved strong performance across datasets, highlighting the impact of representation choice.