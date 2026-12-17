import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface EnergyFlowGraphProps {
  soc: number;
  zpeRate: number;
  mode: string;
}

export const EnergyFlowGraph: React.FC<EnergyFlowGraphProps> = ({ soc, zpeRate, mode }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear any existing SVG
    d3.select(containerRef.current).selectAll('*').remove();

    const width = containerRef.current.clientWidth;
    const height = 200; // Fixed height for the visualization
    const centerX = width / 2;
    const centerY = height / 2;

    const svg = d3.select(containerRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .style('overflow', 'visible');

    // Define Nodes
    const nodes = [
      { id: 'HydroSyn77 Core', x: centerX, y: centerY, type: 'core', radius: 30, color: '#10b981' },
      { id: 'Orbital Mesh', x: centerX - 120, y: centerY - 60, type: 'grid', radius: 15, color: '#f59e0b' },
      { id: 'ZPE Collector', x: centerX + 120, y: centerY - 60, type: 'grid', radius: 15, color: '#06b6d4' },
      { id: 'Plasma Drive', x: centerX - 120, y: centerY + 60, type: 'grid', radius: 15, color: '#a855f7' },
      { id: 'Aux Node', x: centerX + 120, y: centerY + 60, type: 'grid', radius: 15, color: '#64748b' },
    ];

    // Define Links
    const links = [
      { source: nodes[1], target: nodes[0], color: '#f59e0b', id: 'l1' },
      { source: nodes[2], target: nodes[0], color: '#06b6d4', id: 'l2' },
      { source: nodes[0], target: nodes[3], color: '#a855f7', id: 'l3' },
      { source: nodes[0], target: nodes[4], color: '#10b981', id: 'l4' },
    ];

    // Create container for lines
    const gLinks = svg.append('g').attr('class', 'links');
    
    // Draw links
    links.forEach(link => {
      gLinks.append('line')
        .attr('x1', link.source.x)
        .attr('y1', link.source.y)
        .attr('x2', link.target.x)
        .attr('y2', link.target.y)
        .attr('stroke', link.color)
        .attr('stroke-width', 2)
        .attr('stroke-opacity', 0.3)
        .attr('stroke-dasharray', '4,4');
    });

    // Create container for nodes
    const gNodes = svg.append('g').attr('class', 'nodes');

    // Draw nodes
    nodes.forEach(node => {
      // Glow filter
      const defs = svg.append('defs');
      const filter = defs.append('filter').attr('id', `glow-${node.id}`);
      filter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'coloredBlur');
      const feMerge = filter.append('feMerge');
      feMerge.append('feMergeNode').attr('in', 'coloredBlur');
      feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

      gNodes.append('circle')
        .attr('cx', node.x)
        .attr('cy', node.y)
        .attr('r', node.radius)
        .attr('fill', node.type === 'core' ? '#10b981' : '#1e293b')
        .attr('stroke', node.color)
        .attr('stroke-width', node.type === 'core' ? 0 : 2)
        .attr('filter', `url(#glow-${node.id})`);

      // Inner pulsing ring for core
      if (node.type === 'core') {
        gNodes.append('circle')
          .attr('cx', node.x)
          .attr('cy', node.y)
          .attr('r', node.radius - 5)
          .attr('fill', 'transparent')
          .attr('stroke', '#fff')
          .attr('stroke-width', 2)
          .attr('stroke-opacity', 0.5)
          .attr('class', 'core-pulse');
      }

      gNodes.append('text')
        .attr('x', node.x)
        .attr('y', node.y + node.radius + 15)
        .attr('text-anchor', 'middle')
        .attr('fill', '#94a3b8')
        .attr('font-size', '10px')
        .attr('font-family', 'monospace')
        .text(node.id);
        
      if (node.type === 'core') {
         gNodes.append('text')
          .attr('x', node.x)
          .attr('y', node.y + 4)
          .attr('text-anchor', 'middle')
          .attr('fill', '#fff')
          .attr('font-size', '12px')
          .attr('font-family', 'monospace')
          .attr('font-weight', 'bold')
          .text(`${soc}%`);
      }
    });

    // Function to animate energy particles
    const animateParticles = () => {
      const particles = svg.append('g').attr('class', 'particles');
      
      const sendParticle = (link: any) => {
        // Adjust speed based on ZPE rate (higher = faster)
        const duration = 2000 - (zpeRate * 20); // rough calc
        
        const startX = link.source.x;
        const startY = link.source.y;
        const endX = link.target.x;
        const endY = link.target.y;

        particles.append('circle')
          .attr('cx', startX)
          .attr('cy', startY)
          .attr('r', 3)
          .attr('fill', link.color)
          .attr('filter', `url(#glow-${link.source.id})`)
          .transition()
          .duration(Math.max(800, duration))
          .ease(d3.easeLinear)
          .attr('cx', endX)
          .attr('cy', endY)
          .on('end', function() {
            d3.select(this).remove();
            // Loop it
            if(containerRef.current) sendParticle(link);
          });
      };

      links.forEach(link => {
        // Delay random start to make it look like continuous flow
        setTimeout(() => sendParticle(link), Math.random() * 1000);
        setTimeout(() => sendParticle(link), Math.random() * 2000);
      });
    };

    animateParticles();

    // Pulse core animation
    const pulse = () => {
      svg.selectAll('.core-pulse')
        .transition()
        .duration(1000)
        .attr('r', 35)
        .attr('stroke-opacity', 0)
        .transition()
        .duration(0)
        .attr('r', 25)
        .attr('stroke-opacity', 0.8)
        .on('end', pulse);
    };
    pulse();

    // Cleanup on unmount
    return () => {
      d3.select(containerRef.current).selectAll('*').remove();
    };

  }, [soc, zpeRate, mode]);

  return (
    <div className="w-full relative h-[220px] bg-black/40 rounded-xl border border-white/10 flex items-center justify-center p-4">
      <div className="absolute top-2 left-3 text-[9px] font-mono text-white/50 uppercase flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        Real-Time Energy Flow Matrix
      </div>
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};
